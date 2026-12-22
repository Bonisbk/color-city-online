import { Client } from "@colyseus/sdk";
import { RemotePlayer } from "../players/RemotePlayer.js";

export class NetworkManager {

    constructor(scene, localPlayer, controller) {

        this.scene = scene;

        this.localPlayer = localPlayer;

        this.controller = controller;

        this.client = new Client(
            "ws://127.0.0.1:2567"
        ); // Dirección del servidor.

        this.room = null;

        this.remotePlayers = new Map();

        this.connected = false;

        this.initialized = false;

        this.sendTimer = 0;

        this.sendInterval = 0.05; // 20 envíos por segundo.
    }

    // CONEXIÓN CON COLYSEUS.

    async connect() {

        this.setStatus("Conectando con el servidor...");

        try {

            this.room = await this.client.joinOrCreate(
                "city"
            );

            this.connected = true;

            console.log("Sala conectada:", this.room.roomId);

            console.log("Jugador local:", this.room.sessionId);

            // CORRECCIONES DEL SERVIDOR.

            this.room.onMessage("correction", (data) => {

                this.localPlayer.mesh.position.set(
                    data.x, data.y, data.z
                );

                this.controller.velocityY = 0;

                this.controller.isJumping = data.y > 0.2;
            });

            // DESCONEXIÓN DEL SERVIDOR.

            this.room.onLeave(() => {

                this.connected = false;

                this.initialized = false;

                this.clearRemotePlayers();

                this.setStatus("Servidor desconectado");
            });

            this.setStatus("Conectado. Cargando jugadores...");

        } catch (error) {

            console.error("Error de conexión:", error);

            this.setStatus(
                "Sin conexión. Modo individual."
            );
        }
    }

    // ACTUALIZA LOS JUGADORES.

    update(delta) {

        if (!this.connected || !this.room) return;

        const players = this.room.state?.players;

        if (!players) return;

        const ownState = players.get(this.room.sessionId);

        if (!ownState) return;

        // CONFIGURA EL PERSONAJE LOCAL.

        if (!this.initialized) {

            this.localPlayer.mesh.position.set(

                ownState.x,
                ownState.y,
                ownState.z
            );

            this.localPlayer.mesh.rotation.y =
                ownState.rotation;

            this.controller.velocityY = 0;

            this.controller.isJumping = false;

            // Cambia el color de la camiseta y las mangas.

            const previousColor = this.localPlayer.color;

            this.localPlayer.mesh.traverse((object) => {

                if (object.isMesh &&
                    object.material?.color &&
                    object.material.color.getHex() === previousColor) {

                    object.material.color.set(ownState.color);
                }
            });

            this.localPlayer.color = ownState.color;

            this.initialized = true;
        }

        // CREA Y ACTUALIZA JUGADORES REMOTOS.

        players.forEach((data, sessionId) => {

            if (sessionId === this.room.sessionId) return;

            if (!this.remotePlayers.has(sessionId)) {

                const remote = new RemotePlayer(
                    this.scene, data
                );

                this.remotePlayers.set(
                    sessionId, remote
                );

                console.log("Jugador conectado:", data.name);
            }

            const remote = this.remotePlayers.get(
                sessionId
            );

            remote.setState(data);

            remote.update(delta);
        });

        // ELIMINA JUGADORES DESCONECTADOS.

        for (const [sessionId, remote] of this.remotePlayers) {

            if (!players.has(sessionId)) {

                remote.dispose();

                this.remotePlayers.delete(sessionId);
            }
        }

        // ENVÍA EL MOVIMIENTO LOCAL.

        this.sendTimer += delta;

        if (this.sendTimer >= this.sendInterval) {

            this.sendTimer = 0;

            const position = this.localPlayer.mesh.position;

            this.room.send("move", {

                x: position.x,
                y: position.y,
                z: position.z,

                rotation: this.localPlayer.mesh.rotation.y,

                running: Boolean(this.controller.keys["shift"])
            });
        }

        // ACTUALIZA LA INFORMACIÓN EN PANTALLA.

        this.setStatus(

            `${ownState.name} | Jugadores: ${players.size}/10`
        );
    }

    // ELIMINA TODOS LOS JUGADORES REMOTOS.

    clearRemotePlayers() {

        for (const remote of this.remotePlayers.values()) {

            remote.dispose();
        }

        this.remotePlayers.clear();
    }

    // ACTUALIZA EL MENSAJE DE ESTADO.

    setStatus(message) {

        const status = document.getElementById("status");

        if (status && status.textContent !== message) {

            status.textContent = message;
        }
    }
}