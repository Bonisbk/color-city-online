import * as THREE from "three"; // Importa Three.js.

export class CameraController {

    constructor(camera, player) {

        this.camera = camera; // Cámara principal.
        this.player = player; // Personaje que debe seguir.

        this.offset = new THREE.Vector3(
            0, 6, 10
        ); // Altura y distancia respecto al personaje.

        this.target = new THREE.Vector3();

        this.camera.position.copy(
            this.player.mesh.position
        ).add(this.offset); // Establece la posición inicial.
    }

    // ACTUALIZACIÓN DE LA CÁMARA.

    update(delta) {

        const desiredPosition = this.player.mesh.position
            .clone()
            .add(this.offset); // Calcula la posición deseada.

        const smoothing = 1 - Math.exp(-8 * delta);

        this.camera.position.lerp(
            desiredPosition, smoothing
        ); // Desplazamiento suave de la cámara.

        this.target.copy(this.player.mesh.position);

        this.target.y += 1.5; // Mira hacia el torso del personaje.

        this.camera.lookAt(this.target);
    }
}