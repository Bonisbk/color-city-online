import * as THREE from "three"; // Importa Three.js.

export class CollisionManager {

    constructor() {

        this.obstacles = []; // Almacena los obstáculos de la ciudad.
    }

    // REGISTRO DE OBJETOS SÓLIDOS.

    addObstacle(mesh) {

        const box = new THREE.Box3().setFromObject(mesh); // Calcula los límites del objeto.

        this.obstacles.push(box); // Guarda los límites del obstáculo.
    }

    // COMPROBACIÓN DE COLISIONES.

    collides(x, z, radius = 0.7) {

        for (const obstacle of this.obstacles) {

            const closestX = THREE.MathUtils.clamp(
                x, obstacle.min.x, obstacle.max.x
            ); // Punto más cercano en el eje X.

            const closestZ = THREE.MathUtils.clamp(
                z, obstacle.min.z, obstacle.max.z
            ); // Punto más cercano en el eje Z.

            const dx = x - closestX; // Distancia horizontal.
            const dz = z - closestZ; // Distancia en profundidad.

            if (dx * dx + dz * dz < radius * radius) {

                return true; // Existe una colisión.
            }
        }

        return false; // El movimiento está permitido.
    }

    // NÚMERO DE OBSTÁCULOS REGISTRADOS.

    getObstacleCount() {

        return this.obstacles.length;
    }
}