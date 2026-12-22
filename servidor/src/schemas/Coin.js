import { Schema, type } from "@colyseus/schema";

export class Coin extends Schema {

    constructor(x = 0, z = 0) {
        super();

        this.x = x; // Posición horizontal de la moneda.
        this.z = z; // Posición en profundidad.
        this.active = true; // Indica si está disponible.
    }
}

type("number")(Coin.prototype, "x");
type("number")(Coin.prototype, "z");
type("boolean")(Coin.prototype, "active");