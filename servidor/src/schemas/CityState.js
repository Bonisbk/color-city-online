import { Schema, MapSchema, type } from "@colyseus/schema";
import { Player } from "./Player.js";

export class CityState extends Schema {

    constructor() {
        super(); // Inicializa la clase padre.

        this.players = new MapSchema(); // Jugadores conectados.
    }
}

// Sincroniza el mapa de jugadores con los clientes.
type({ map: Player })(CityState.prototype, "players");
