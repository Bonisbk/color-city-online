import express from "express";
import { createServer } from "node:http";
import { Server, WebSocketTransport } from "colyseus";
import { CityRoom } from "./rooms/CityRoom.js";

const app = express(); // Crea la aplicación Express.
const PORT = 2567; // Puerto del servidor multijugador.

app.get("/", (req, res) => {

    res.json({
        game: "Color City Online",
        status: "Servidor activo",
        version: "1.0.0"
    });
});

const httpServer = createServer(app); // Servidor HTTP.

const gameServer = new Server({

    transport: new WebSocketTransport({
        server: httpServer
    })

});

gameServer.define("city", CityRoom); // Registra la sala.

await gameServer.listen(PORT, "127.0.0.1");

console.log(`Servidor activo en http://127.0.0.1:${PORT}`);
