import { Room } from "colyseus"; // Importa las salas.
import { CityState } from "../schemas/CityState.js";
import { Player } from "../schemas/Player.js";
import { WorldCollision } from "../world/WorldCollision.js";

export class CityRoom extends Room {

    onCreate() {

        this.maxClients = 10; // Máximo de jugadores.

        this.state = new CityState(); // Estado compartido.

        this.collision = new WorldCollision(); // Colisiones del servidor.

        this.movementTimes = new Map(); // Control temporal del movimiento.

        console.log("Sala Color City creada");

        // RECIBE LAS POSICIONES DE LOS JUGADORES.

        this.onMessage("move", (client, data) => {

            const player = this.state.players.get(
                client.sessionId
            ); // Busca al jugador conectado.

            if (!player || !data) return;

            // VALIDA LOS DATOS RECIBIDOS.

            if (!Number.isFinite(data.x) ||
                !Number.isFinite(data.y) ||
                !Number.isFinite(data.z) ||
                !Number.isFinite(data.rotation)) return;

            const now = Date.now(); // Tiempo actual.

            const previousTime = this.movementTimes.get(
                client.sessionId
            ) ?? now;

            const elapsed = Math.min(
                (now - previousTime) / 1000, 0.25
            ); // Tiempo transcurrido.

            if (elapsed < 0.025) return; // Limita la frecuencia.

            this.movementTimes.set(client.sessionId, now);

            const x = Math.max(-48, Math.min(48, data.x));
            const z = Math.max(-48, Math.min(48, data.z));
            const y = Math.max(0.2, Math.min(2, data.y));

            const running = data.running === true;

            const speed = running ? 13 : 7;

            const distance = Math.hypot(
                x - player.x,
                z - player.z
            ); // Calcula el desplazamiento solicitado.

            const maxDistance = speed * elapsed + 0.4;

            // VALIDA VELOCIDAD Y OBSTÁCULOS.

            if (distance > maxDistance ||
                !this.collision.canMove(player.x, player.z, x, z)) {

                client.send("correction", {

                    x: player.x,
                    y: player.y,
                    z: player.z

                }); // Devuelve la última posición válida.

                return;
            }

            // ACTUALIZA EL ESTADO COMPARTIDO.

            player.x = x;
            player.y = y;
            player.z = z;

            player.rotation = Math.atan2(
                Math.sin(data.rotation),
                Math.cos(data.rotation)
            );

            player.running = running;
        });
    }

    // CONEXIÓN DE UN JUGADOR.

    onJoin(client) {

        const player = new Player();

        player.name = "Jugador-" + client.sessionId.slice(0, 4);

        const colors = [

            "#00BFFF",
            "#FF4757",
            "#2ED573",
            "#FFA502",
            "#A855F7",
            "#FF69B4",
            "#FFD700",
            "#20B2AA",
            "#FF6347",
            "#FFFFFF"
        ];

        const usedColors = new Set();

        this.state.players.forEach((other) => {

            usedColors.add(other.color);
        });

        player.color = colors.find(
            color => !usedColors.has(color)
        ) ?? "#00BFFF"; // Asigna un color disponible.

        player.x = Math.random() * 6 - 3;
        player.y = 0.2;
        player.z = Math.random() * 6 - 3;

        this.state.players.set(
            client.sessionId, player
        ); // Registra al jugador.

        this.movementTimes.set(
            client.sessionId, Date.now()
        );

        console.log(`${player.name} se ha conectado`);

        console.log(
            `Jugadores conectados: ${this.state.players.size}`
        );
    }

    // DESCONEXIÓN DE UN JUGADOR.

    onLeave(client) {

        this.state.players.delete(client.sessionId);

        this.movementTimes.delete(client.sessionId);

        console.log(`Jugador ${client.sessionId} desconectado`);

        console.log(
            `Jugadores conectados: ${this.state.players.size}`
        );
    }

    // CIERRE DE LA SALA.

    onDispose() {

        console.log("Sala Color City cerrada");
    }
}