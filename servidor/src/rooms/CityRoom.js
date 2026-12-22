import { Room } from "colyseus";
import { CityState } from "../schemas/CityState.js";
import { Player } from "../schemas/Player.js";
import { Coin } from "../schemas/Coin.js";
import { WorldCollision } from "../world/WorldCollision.js";

export class CityRoom extends Room {

    onCreate() {

        this.maxClients = 10; // Máximo de jugadores.
        this.state = new CityState(); // Estado compartido.
        this.collision = new WorldCollision(); // Colisiones.
        this.movementTimes = new Map(); // Control de movimientos.

        this.createCoins(); // Generamos las monedas.

        console.log("Sala Color City creada");

        this.onMessage("move", (client, data) => {

            const player = this.state.players.get(client.sessionId);

            if (!player || !data) return;

            // Validamos las coordenadas recibidas.
            if (
                !Number.isFinite(data.x) ||
                !Number.isFinite(data.y) ||
                !Number.isFinite(data.z) ||
                !Number.isFinite(data.rotation)
            ) return;

            const now = Date.now();
            const previousTime =
                this.movementTimes.get(client.sessionId) ?? now;

            const elapsed = Math.min(
                (now - previousTime) / 1000, 0.25
            );

            if (elapsed < 0.025) return;

            this.movementTimes.set(client.sessionId, now);

            // Limitamos el movimiento al tamaño de la ciudad.
            const x = Math.max(-48, Math.min(48, data.x));
            const z = Math.max(-48, Math.min(48, data.z));
            const y = Math.max(0.2, Math.min(2, data.y));

            const running = data.running === true;
            const speed = running ? 13 : 7;

            const distance = Math.hypot(
                x - player.x,
                z - player.z
            );

            const maxDistance = speed * elapsed + 0.4;

            // Impedimos movimientos inválidos.
            if (
                distance > maxDistance ||
                !this.collision.canMove(player.x, player.z, x, z)
            ) {
                client.send("correction", {
                    x: player.x,
                    y: player.y,
                    z: player.z
                });

                return;
            }

            player.x = x;
            player.y = y;
            player.z = z;

            player.rotation = Math.atan2(
                Math.sin(data.rotation),
                Math.cos(data.rotation)
            );

            player.running = running;

            this.collectCoins(player); // Comprobamos las monedas.
        });
    }

    createCoins() {

        let id = 0;

        // Distribuimos monedas por las calles principales.
        for (let position = -40; position <= 40; position += 8) {

            if (position === 0) continue;

            this.state.coins.set(
                String(id++),
                new Coin(position, 0)
            );

            this.state.coins.set(
                String(id++),
                new Coin(0, position)
            );
        }

        console.log("Monedas creadas:", this.state.coins.size);
    }

    collectCoins(player) {

        this.state.coins.forEach((coin) => {

            if (!coin.active) return;

            const distance = Math.hypot(
                player.x - coin.x,
                player.z - coin.z
            );

            if (distance < 1.5) {

                coin.active = false; // Desaparece para todos.
                player.score += 10; // Sumamos diez puntos.

                console.log(
                    `${player.name}: ${player.score} puntos`
                );

                // La moneda reaparece después de 15 segundos.
                this.clock.setTimeout(() => {
                    coin.active = true;
                }, 15000);
            }
        });
    }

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

        this.state.players.forEach(other => {
            usedColors.add(other.color);
        });

        player.color = colors.find(
            color => !usedColors.has(color)
        ) ?? "#00BFFF";

        player.x = Math.random() * 6 - 3;
        player.y = 0.2;
        player.z = Math.random() * 6 - 3;
        player.score = 0;

        this.state.players.set(client.sessionId, player);

        this.movementTimes.set(client.sessionId, Date.now());

        console.log(`${player.name} se ha conectado`);
        console.log("Jugadores conectados:", this.state.players.size);
    }

    onLeave(client) {

        this.state.players.delete(client.sessionId);
        this.movementTimes.delete(client.sessionId);

        console.log(`Jugador ${client.sessionId} desconectado`);
        console.log("Jugadores conectados:", this.state.players.size);
    }

    onDispose() {

        console.log("Sala Color City cerrada");
    }
}