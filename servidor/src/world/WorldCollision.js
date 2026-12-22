export class WorldCollision {

    constructor() {

        this.obstacles = []; // Almacena los obstáculos.

        this.createBuildings(); // Registra los edificios.
        this.createTrees(); // Registra los árboles.

        this.addObstacle(27, 27, 6, 6); // Registra la fuente.
    }

    // REGISTRO DE OBSTÁCULOS.

    addObstacle(x, z, width, depth) {

        this.obstacles.push({

            minX: x - width / 2,
            maxX: x + width / 2,
            minZ: z - depth / 2,
            maxZ: z + depth / 2

        }); // Guarda los límites del objeto.
    }

    // REGISTRO DE EDIFICIOS.

    createBuildings() {

        for (let x = -36; x <= 36; x += 12) {

            for (let z = -36; z <= 36; z += 12) {

                if (Math.abs(x) < 10 || Math.abs(z) < 10) continue;

                if (x > 0 && z > 0) continue;

                this.addObstacle(x, z, 8, 8); // Edificio sólido.
            }
        }
    }

    // REGISTRO DE ÁRBOLES.

    createTrees() {

        for (let x = 14; x <= 40; x += 8) {

            for (let z = 14; z <= 40; z += 8) {

                this.addObstacle(x, z, 0.6, 0.6); // Tronco.
            }
        }
    }

    // COMPROBACIÓN DE COLISIONES.

    collides(x, z, radius = 0.7) {

        for (const obstacle of this.obstacles) {

            const closestX = Math.max(
                obstacle.minX,
                Math.min(x, obstacle.maxX)
            );

            const closestZ = Math.max(
                obstacle.minZ,
                Math.min(z, obstacle.maxZ)
            );

            const dx = x - closestX;
            const dz = z - closestZ;

            if (dx * dx + dz * dz < radius * radius) {

                return true; // Movimiento bloqueado.
            }
        }

        return false; // Movimiento permitido.
    }

    // COMPRUEBA EL RECORRIDO ENTRE DOS POSICIONES.

    canMove(fromX, fromZ, toX, toZ) {

        const distance = Math.hypot(
            toX - fromX, toZ - fromZ
        ); // Distancia recorrida.

        const steps = Math.max(
            1, Math.ceil(distance / 0.2)
        ); // Divide el recorrido en pequeños pasos.

        for (let i = 1; i <= steps; i++) {

            const progress = i / steps;

            const x = fromX + (toX - fromX) * progress;
            const z = fromZ + (toZ - fromZ) * progress;

            if (this.collides(x, z)) {

                return false; // Existe un obstáculo en el recorrido.
            }
        }

        return true;
    }
}