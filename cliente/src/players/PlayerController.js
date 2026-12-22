import * as THREE from "three"; // Importa Three.js.

export class PlayerController {

    constructor(player) {

        this.player = player; // Personaje que vamos a controlar.

        this.keys = {}; // Guarda las teclas pulsadas.

        this.walkSpeed = 7; // Velocidad al caminar.
        this.runSpeed = 13; // Velocidad al correr.

        this.gravity = 20; // Gravedad del videojuego.
        this.jumpForce = 8; // Fuerza del salto.

        this.velocityY = 0; // Velocidad vertical.
        this.groundY = 0.2; // Altura inicial del suelo.
        this.isJumping = false; // Indica si está saltando.
        this.jumpRequested = false; // Solicita un nuevo salto.

        this.registerEvents(); // Activa los controles.
    }

    // REGISTRO DE LOS EVENTOS DEL TECLADO.

    registerEvents() {

        window.addEventListener("keydown", (event) => {

            const key = event.key.toLowerCase();

            this.keys[key] = true; // Registra la tecla pulsada.

            if (["arrowup", "arrowdown", "arrowleft",
                "arrowright", " "].includes(key)) {

                event.preventDefault(); // Evita acciones del navegador.
            }

            if (event.code === "Space" && !event.repeat) {

                this.jumpRequested = true; // Solicita un salto.
            }
        });

        window.addEventListener("keyup", (event) => {

            this.keys[event.key.toLowerCase()] = false;
        });

        window.addEventListener("blur", () => {

            this.keys = {}; // Evita movimientos al cambiar de ventana.
            this.jumpRequested = false;
        });
    }

    // ACTUALIZACIÓN DEL MOVIMIENTO.

    update(delta) {

        const direction = new THREE.Vector3();

        // Movimiento hacia delante.
        if (this.keys["w"] || this.keys["arrowup"]) {

            direction.z -= 1;
        }

        // Movimiento hacia atrás.
        if (this.keys["s"] || this.keys["arrowdown"]) {

            direction.z += 1;
        }

        // Movimiento hacia la izquierda.
        if (this.keys["a"] || this.keys["arrowleft"]) {

            direction.x -= 1;
        }

        // Movimiento hacia la derecha.
        if (this.keys["d"] || this.keys["arrowright"]) {

            direction.x += 1;
        }

        const moving = direction.lengthSq() > 0;

        const running = Boolean(this.keys["shift"]);

        const speed = running ? this.runSpeed : this.walkSpeed;

        if (moving) {

            direction.normalize(); // Evita mayor velocidad en diagonal.

            this.player.mesh.position.addScaledVector(
                direction, speed * delta
            ); // Desplaza al personaje.

            this.player.mesh.rotation.y = Math.atan2(
                direction.x, direction.z
            ); // Orienta al personaje hacia el movimiento.
        }

        // LIMITACIÓN DEL TERRENO.

        this.player.mesh.position.x = THREE.MathUtils.clamp(
            this.player.mesh.position.x, -48, 48
        );

        this.player.mesh.position.z = THREE.MathUtils.clamp(
            this.player.mesh.position.z, -48, 48
        );

        // SALTO DEL PERSONAJE.

        if (this.jumpRequested && !this.isJumping) {

            this.velocityY = this.jumpForce;
            this.isJumping = true;
        }

        this.jumpRequested = false;

        // APLICACIÓN DE LA GRAVEDAD.

        if (this.isJumping) {

            this.velocityY -= this.gravity * delta;

            this.player.mesh.position.y += this.velocityY * delta;

            // Comprueba si vuelve a tocar el suelo.
            if (this.player.mesh.position.y <= this.groundY) {

                this.player.mesh.position.y = this.groundY;

                this.velocityY = 0;
                this.isJumping = false;
            }
        }

        // Actualiza la animación del personaje.
        this.player.animate(delta, moving, running);
    }
}