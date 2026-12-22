import * as THREE from "three"; // Importa la librería Three.js.
import { CollisionManager } from "./CollisionManager.js"; // Gestiona las colisiones.
export class City {

    constructor(scene) {

        this.scene = scene; // Escena principal del juego.

        this.collisionManager = new CollisionManager(); // Crea el gestor de colisiones.

        this.createGround(); // Crea el terreno.
        this.createRoads(); // Crea las carreteras.
        this.createBuildings(); // Crea los edificios.
        this.createPark(); // Crea el parque.
    }

    // MÉTODO REUTILIZABLE PARA CREAR FIGURAS RECTANGULARES.

    createBox(width, height, depth, color, x, y, z) {

        const geometry = new THREE.BoxGeometry(
            width, height, depth
        ); // Define las dimensiones.

        const material = new THREE.MeshStandardMaterial({
            color: color
        }); // Define el material y su color.

        const mesh = new THREE.Mesh(
            geometry, material
        ); // Une geometría y material.

        mesh.position.set(x, y, z); // Posición tridimensional.

        mesh.castShadow = true; // Proyecta sombras.
        mesh.receiveShadow = true; // Recibe sombras.

        this.scene.add(mesh); // Añade el objeto a la escena.

        return mesh; // Devuelve el objeto creado.
    }

    // CREACIÓN DEL TERRENO.

    createGround() {

        this.createBox(
            100, 0.2, 100,
            0x79C267,
            0, -0.1, 0
        );
    }

    // CREACIÓN DE CARRETERAS Y ACERAS.

    createRoads() {

        // Carreteras principales.
        this.createBox(100, 0.1, 10, 0x343A40, 0, 0.05, 0);
        this.createBox(10, 0.1, 100, 0x343A40, 0, 0.06, 0);

        // Aceras a ambos lados.
        for (const side of [-1, 1]) {

            this.createBox(
                100, 0.2, 2,
                0xCCCCCC, 0, 0.1, side * 6
            );

            this.createBox(
                2, 0.2, 100,
                0xCCCCCC, side * 6, 0.1, 0
            );
        }

        // Líneas discontinuas.
        for (let i = -45; i <= 45; i += 5) {

            if (Math.abs(i) < 8) continue;

            this.createBox(
                2, 0.02, 0.15,
                0xFFFFFF, i, 0.12, 0
            );

            this.createBox(
                0.15, 0.02, 2,
                0xFFFFFF, 0, 0.12, i
            );
        }

        // Pasos de peatones.
        for (let i = -4; i <= 4; i += 1.3) {

            this.createBox(
                0.65, 0.02, 2.5,
                0xFFFFFF, i, 0.13, 9
            );

            this.createBox(
                0.65, 0.02, 2.5,
                0xFFFFFF, i, 0.13, -9
            );
        }
    }

    // CREACIÓN DE EDIFICIOS.

    createBuildings() {

        const colors = [
            0xFF4757, // Rojo.
            0x00BFFF, // Azul.
            0xFFA502, // Naranja.
            0xA855F7, // Morado.
            0xFF69B4, // Rosa.
            0xFFD700, // Amarillo.
            0x20B2AA  // Turquesa.
        ];

        let index = 0; // Contador de edificios.

        for (let x = -36; x <= 36; x += 12) {

            for (let z = -36; z <= 36; z += 12) {

                // Evita construir sobre las carreteras.
                if (Math.abs(x) < 10 || Math.abs(z) < 10) continue;

                // Reserva espacio para el parque.
                if (x > 0 && z > 0) continue;

                const height = 5 + (index % 5) * 2;

                const color = colors[index % colors.length];

                const building = this.createBox(
                    8, height, 8,
                    color, x, height / 2, z
                ); // Crea el edificio.

                this.collisionManager.addObstacle(building); // Registra el edificio como obstáculo.

                // Ventanas del edificio.
                for (let y = 2; y < height; y += 2) {

                    for (let w = -2; w <= 2; w += 2) {

                        this.createBox(
                            1, 1.2, 0.1,
                            0xB9F2FF,
                            x + w, y, z + 4.05
                        );

                        this.createBox(
                            1, 1.2, 0.1,
                            0xB9F2FF,
                            x + w, y, z - 4.05
                        );
                    }
                }

                index++; // Incrementa el contador.
            }
        }
    }

    // CREACIÓN DE ÁRBOLES.

    createTree(x, z) {

        const trunk = this.createBox(
            0.6, 2, 0.6,
            0x8B4513, x, 1, z
        ); // Tronco del árbol.

        this.collisionManager.addObstacle(trunk); // Registra el tronco como obstáculo.

        const geometry = new THREE.SphereGeometry(
            1.7, 12, 8
        ); // Copa esférica.

        const material = new THREE.MeshStandardMaterial({
            color: 0x228B22
        });

        const leaves = new THREE.Mesh(
            geometry, material
        );

        leaves.position.set(x, 3, z);

        leaves.castShadow = true;

        this.scene.add(leaves);
    }

    // CREACIÓN DEL PARQUE.

    createPark() {

        this.createBox(
            35, 0.15, 35,
            0x50C878, 27, 0.08, 27
        ); // Terreno del parque.

        // Caminos interiores.
        this.createBox(
            30, 0.04, 2,
            0xE5C99A, 27, 0.18, 27
        );

        this.createBox(
            2, 0.04, 30,
            0xE5C99A, 27, 0.18, 27
        );

        // Distribución de árboles.
        for (let x = 14; x <= 40; x += 8) {

            for (let z = 14; z <= 40; z += 8) {

                this.createTree(x, z);
            }
        }

        // Fuente central del parque.
        const fountain = new THREE.Mesh(

            new THREE.CylinderGeometry(3, 3, 0.5, 32),

            new THREE.MeshStandardMaterial({
                color: 0x00BFFF
            })
        );

        fountain.position.set(27, 0.4, 27);

        fountain.receiveShadow = true;

        this.scene.add(fountain);
        this.collisionManager.addObstacle(fountain); // Registra la fuente como obstáculo.
    }
}