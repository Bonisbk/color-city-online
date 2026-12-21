import { Room } from "colyseus";
import { CityState } from "../schemas/CityState.js";
import { Player } from "../schemas/Player.js";

export class CityRoom extends Room {

    onCreate() {

        this.maxClients = 10; // Máximo de jugadores por sala.
        this.state = new CityState(); // Estado inicial de la ciudad.

        console.log("Sala Color City creada");

        this.onMessage("move", (client, data) => {

            const player = this.state.players.get(client.sessionId);

            if (!player || !data) return; // Comprueba que existen.

            if (!Number.isFinite(data.x) ||
                !Number.isFinite(data.z)) return; // Valida coordenadas.

            const dx = Math.max(-1, Math.min(1, data.x));
            const dz = Math.max(-1, Math.min(1, data.z));

            player.running = data.running === true;

            const speed = player.running ? 0.4 : 0.2;

            player.x = Math.max(-50, Math.min(50,
                player.x + dx * speed));

            player.z = Math.max(-50, Math.min(50,
                player.z + dz * speed));

            if (dx !== 0 || dz !== 0) {
                player.rotation = Math.atan2(dx, dz);
            }
        });
    }

    onJoin(client) {

        const player = new Player(); // Crea un jugador.

        player.name = "Jugador-" + client.sessionId.slice(0, 4);

        const colors = [
            "#FF4757",
            "#00D2FF",
            "#2ED573",
            "#FFA502",
            "#A855F7",
            "#FF69B4"
        ];

        player.color = colors[
            Math.floor(Math.random() * colors.length)
        ];

        player.x = Math.random() * 10 - 5;
        player.z = Math.random() * 10 - 5;

        this.state.players.set(client.sessionId, player);

        console.log(`${player.name} se ha conectado`);
    }

    onLeave(client) {

        this.state.players.delete(client.sessionId);

        console.log(`Jugador ${client.sessionId} desconectado`);
    }

    onDispose() {

        console.log("Sala Color City cerrada");
    }
}