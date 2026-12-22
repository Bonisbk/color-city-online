import * as THREE from "three"; // Importa Three.js.

export class PlayerController {

    constructor(player, collisionManager) {

        this.player = player; // Personaje controlado.

        this.collisionManager = collisionManager; // Gestor de obstáculos.

        this.keys = {}; // Guarda las teclas pulsadas.

        this.walkSpeed = 7; // Velocidad al caminar.
        this.runSpeed = 13; // Velocidad al correr.

        this.gravity = 20; // Gravedad.
        this.jumpForce = 8; // Fuerza del salto.

        this.velocityY = 0; // Velocidad vertical.
        this.groundY = 0.2; // Altura del suelo.

        this.isJumping = false; // Estado del salto.
        this.jumpRequested = false; // Solicitud de salto.

        this.radius = 0.7; // Radio de seguridad del personaje.

        this.registerEvents(); // Activa los controles.
    }

    // REGISTRO DE EVENTOS DEL TECLADO.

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

            this.keys = {}; // Reinicia los controles.
            this.jumpRequested = false;
        });
    }

    // ACTUALIZACIÓN DEL PERSONAJE.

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

        const position = this.player.mesh.position;

        const previousX = position.x; // Guarda la posición anterior.
        const previousZ = position.z;

        if (moving) {

            direction.normalize(); // Normaliza el movimiento diagonal.

            // Calcula las coordenadas del próximo movimiento.

            const nextX = THREE.MathUtils.clamp(
                position.x + direction.x * speed * delta,
                -48, 48
            );

            const nextZ = THREE.MathUtils.clamp(
                position.z + direction.z * speed * delta,
                -48, 48
            );

            // COMPROBACIÓN DE COLISIONES EN EL EJE X.

            if (!this.collisionManager.collides(
                nextX, position.z, this.radius
            )) {

                position.x = nextX; // Permite el movimiento horizontal.
            }

            // COMPROBACIÓN DE COLISIONES EN EL EJE Z.

            if (!this.collisionManager.collides(
                position.x, nextZ, this.radius
            )) {

                position.z = nextZ; // Permite el movimiento en profundidad.
            }

            // Orienta al personaje.
            this.player.mesh.rotation.y = Math.atan2(
                direction.x, direction.z
            );
        }

        // SALTO DEL PERSONAJE.

        if (this.jumpRequested && !this.isJumping) {

            this.velocityY = this.jumpForce;
            this.isJumping = true;
        }

        this.jumpRequested = false;

        // APLICACIÓN DE LA GRAVEDAD.

        if (this.isJumping) {

            this.velocityY -= this.gravity * delta;

            position.y += this.velocityY * delta;

            if (position.y <= this.groundY) {

                position.y = this.groundY;

                this.velocityY = 0;
                this.isJumping = false;
            }
        }

        // Comprueba si realmente se ha desplazado.

        const actuallyMoving =
            Math.abs(position.x - previousX) > 0.0001 ||
            Math.abs(position.z - previousZ) > 0.0001;

        // Actualiza la animación.
        this.player.animate(delta, actuallyMoving, running);
    }
}