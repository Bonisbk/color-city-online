import { Schema, MapSchema, type } from "@colyseus/schema";
import { Player } from "./Player.js";
import { Coin } from "./Coin.js";

export class CityState extends Schema {

    constructor() {
        super();

        this.players = new MapSchema(); // Jugadores conectados.
        this.coins = new MapSchema(); // Monedas de la ciudad.
    }
}

type({ map: Player })(CityState.prototype, "players");
type({ map: Coin })(CityState.prototype, "coins");