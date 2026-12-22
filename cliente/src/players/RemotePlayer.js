import * as THREE from "three";
import { Player } from "./Player.js";

export class RemotePlayer {

    constructor(scene, data) {

        this.scene = scene;

        this.player = new Player(
            scene, data.color
        ); // Crea el personaje remoto.

        this.targetPosition = new THREE.Vector3(
            data.x, data.y, data.z
        ); // Posición recibida del servidor.

        this.player.mesh.position.copy(
            this.targetPosition
        );

        this.targetRotation = data.rotation;

        this.player.mesh.rotation.y = data.rotation;

        this.running = data.running;

        this.name = data.name;

        this.createNameLabel(); // Crea el nombre visible.
    }

    // CREACIÓN DEL NOMBRE DEL JUGADOR.

    createNameLabel() {

        const canvas = document.createElement("canvas");

        canvas.width = 512;
        canvas.height = 96;

        const context = canvas.getContext("2d");

        context.fillStyle = "rgba(15, 23, 42, 0.85)";

        context.fillRect(0, 0, 512, 96);

        context.font = "bold 36px Arial";

        context.fillStyle = "#FFFFFF";

        context.textAlign = "center";

        context.textBaseline = "middle";

        context.fillText(this.name, 256, 48);

        const texture = new THREE.CanvasTexture(canvas);

        const material = new THREE.SpriteMaterial({

            map: texture,
            transparent: true,
            depthWrite: false
        });

        this.label = new THREE.Sprite(material);

        this.label.scale.set(3.2, 0.6, 1);

        this.label.position.set(0, 3.2, 0);

        this.player.mesh.add(this.label);
    }

    // RECIBE EL ESTADO DEL SERVIDOR.

    setState(data) {

        this.targetPosition.set(
            data.x, data.y, data.z
        );

        this.targetRotation = data.rotation;

        this.running = data.running;
    }

    // ACTUALIZA EL MOVIMIENTO REMOTO.

    update(delta) {

        const position = this.player.mesh.position;

        const distance = Math.hypot(

            this.targetPosition.x - position.x,

            this.targetPosition.z - position.z
        );

        const moving = distance > 0.03;

        const smoothing = 1 - Math.exp(-15 * delta);

        position.lerp(
            this.targetPosition, smoothing
        ); // Suaviza el movimiento.

        const rotation = this.player.mesh.rotation.y;

        const difference = Math.atan2(

            Math.sin(this.targetRotation - rotation),

            Math.cos(this.targetRotation - rotation)
        );

        this.player.mesh.rotation.y +=
            difference * smoothing;

        this.player.animate(
            delta, moving, this.running
        );
    }

    // ELIMINA AL JUGADOR DESCONECTADO.

    dispose() {

        this.scene.remove(this.player.mesh);

        this.player.mesh.traverse((object) => {

            if (object.geometry) {

                object.geometry.dispose();
            }

            if (object.material) {

                if (object.material.map) {

                    object.material.map.dispose();
                }

                object.material.dispose();
            }
        });
    }
}