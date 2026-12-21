import { Schema, type } from "@colyseus/schema";

export class Player extends Schema {

    constructor() {
        super(); // Inicializa la clase padre.

        this.name = ""; // Nombre del jugador.
        this.x = 0; // Posición horizontal.
        this.y = 0; // Altura del jugador.
        this.z = 0; // Posición en profundidad.
        this.rotation = 0; // Orientación del personaje.
        this.color = "#00FFFF"; // Color del personaje.
        this.score = 0; // Puntuación acumulada.
        this.running = false; // Indica si está corriendo.
        this.inVehicle = false; // Indica si está en un vehículo.
    }
}

// Propiedades que se sincronizarán con los clientes.
type("string")(Player.prototype, "name");
type("number")(Player.prototype, "x");
type("number")(Player.prototype, "y");
type("number")(Player.prototype, "z");
type("number")(Player.prototype, "rotation");
type("string")(Player.prototype, "color");
type("number")(Player.prototype, "score");
type("boolean")(Player.prototype, "running");
type("boolean")(Player.prototype, "inVehicle");
