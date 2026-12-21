import { Client } from "@colyseus/sdk";

const cliente1 = new Client("ws://127.0.0.1:2567");
const cliente2 = new Client("ws://127.0.0.1:2567");

try {

    const sala1 = await cliente1.joinOrCreate("city"); // Conecta al primer jugador.

    const sala2 = await cliente2.joinOrCreate("city"); // Conecta al segundo jugador.

    console.log("Jugador 1:", sala1.sessionId);
    console.log("Jugador 2:", sala2.sessionId);

    console.log("Sala jugador 1:", sala1.roomId);
    console.log("Sala jugador 2:", sala2.roomId);

    console.log("Misma sala:", sala1.roomId === sala2.roomId);

    await new Promise(resolve => setTimeout(resolve, 1000));

    console.log("Estado compartido:", sala1.state);

    await sala1.leave(); // Desconecta al primer jugador.
    await sala2.leave(); // Desconecta al segundo jugador.

} catch (error) {

    console.error("Error de conexión:", error);

}