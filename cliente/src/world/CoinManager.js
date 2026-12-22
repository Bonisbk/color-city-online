import * as THREE from "three";

export class CoinManager {

    constructor(scene, networkManager) {

        this.scene = scene;
        this.networkManager = networkManager;
        this.coins = new Map(); // Monedas visibles.
        this.time = 0;

        this.geometry = new THREE.CylinderGeometry(
            0.55, 0.55, 0.18, 32
        );

        this.material = new THREE.MeshStandardMaterial({
            color: 0xFFD700,
            metalness: 0.65,
            roughness: 0.25,
            emissive: 0xFFAA00,
            emissiveIntensity: 0.35
        });
    }

    createCoin(data) {

        const group = new THREE.Group();

        const coin = new THREE.Mesh(
            this.geometry,
            this.material
        );

        coin.rotation.x = Math.PI / 2;
        coin.castShadow = true;

        group.add(coin);

        // Añadimos un borde decorativo.
        const border = new THREE.Mesh(
            new THREE.TorusGeometry(0.48, 0.045, 8, 32),
            this.material
        );

        border.position.z = 0.1;
        group.add(border);

        group.position.set(data.x, 1, data.z);

        this.scene.add(group);

        return group;
    }

    update(delta) {

        this.time += delta;

        const network = this.networkManager;

        const state = network.connected
            ? network.room?.state?.coins
            : null;

        if (!state) {

            this.coins.forEach(coin => {
                coin.visible = false;
            });

            return;
        }

        state.forEach((data, id) => {

            if (!this.coins.has(id)) {

                this.coins.set(
                    id,
                    this.createCoin(data)
                );
            }

            const coin = this.coins.get(id);

            coin.visible = data.active;
            coin.rotation.y += delta * 2.5;

            // Movimiento flotante de las monedas.
            coin.position.y =
                1.1 + Math.sin(this.time * 3 + Number(id)) * 0.2;
        });

        // Eliminamos monedas que ya no existen.
        for (const [id, coin] of this.coins) {

            if (!state.has(id)) {

                this.scene.remove(coin);
                coin.children[1]?.geometry.dispose();
                this.coins.delete(id);
            }
        }
    }
}