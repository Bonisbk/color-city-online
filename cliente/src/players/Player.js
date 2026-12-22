import * as THREE from "three"; // Importa Three.js.

export class Player {

    constructor(scene, color = 0x00BFFF) {

        this.scene = scene; // Escena principal.
        this.color = color; // Color de la camiseta.
        this.mesh = new THREE.Group(); // Agrupa las partes del personaje.
        this.animationTime = 0; // Controla el tiempo de animación.

        this.createBody(); // Construye el personaje.

        this.mesh.position.set(0, 0.2, 0); // Posición inicial.

        this.scene.add(this.mesh); // Añade el personaje a la ciudad.
    }

    // MÉTODO PARA CREAR PARTES DEL CUERPO.

    createPart(width, height, depth, color, x, y, z, parent = this.mesh) {

        const geometry = new THREE.BoxGeometry(width, height, depth);

        const material = new THREE.MeshStandardMaterial({ color });

        const part = new THREE.Mesh(geometry, material);

        part.position.set(x, y, z); // Coloca la parte del cuerpo.
        part.castShadow = true; // Proyecta sombras.
        part.receiveShadow = true; // Recibe sombras.

        parent.add(part); // Añade la pieza al grupo correspondiente.

        return part;
    }

    // CONSTRUCCIÓN DEL PERSONAJE.

    createBody() {

        const skin = 0xE8B78A; // Color de piel.
        const trousers = 0x263B65; // Color del pantalón.
        const shoes = 0xFFD700; // Color de los zapatos.

        // Torso.
        this.createPart(0.85, 0.9, 0.45, this.color, 0, 1.45, 0);

        // Cabeza.
        this.createPart(0.65, 0.65, 0.65, skin, 0, 2.25, 0);

        // Pelo.
        this.createPart(0.68, 0.18, 0.68, 0x493022, 0, 2.58, 0);

        // Ojos.
        this.createPart(0.09, 0.1, 0.04, 0x111111, -0.15, 2.3, 0.34);
        this.createPart(0.09, 0.1, 0.04, 0x111111, 0.15, 2.3, 0.34);

        // Boca.
        this.createPart(0.18, 0.04, 0.04, 0x994444, 0, 2.1, 0.34);

        // Brazo izquierdo.
        this.leftArm = new THREE.Group();
        this.leftArm.position.set(-0.57, 1.8, 0);
        this.mesh.add(this.leftArm);

        this.createPart(
            0.25, 0.35, 0.3,
            this.color, 0, -0.1, 0, this.leftArm
        );

        this.createPart(
            0.23, 0.45, 0.25,
            skin, 0, -0.48, 0, this.leftArm
        );

        // Brazo derecho.
        this.rightArm = new THREE.Group();
        this.rightArm.position.set(0.57, 1.8, 0);
        this.mesh.add(this.rightArm);

        this.createPart(
            0.25, 0.35, 0.3,
            this.color, 0, -0.1, 0, this.rightArm
        );

        this.createPart(
            0.23, 0.45, 0.25,
            skin, 0, -0.48, 0, this.rightArm
        );

        // Pierna izquierda.
        this.leftLeg = new THREE.Group();
        this.leftLeg.position.set(-0.23, 1, 0);
        this.mesh.add(this.leftLeg);

        this.createPart(
            0.35, 0.75, 0.35,
            trousers, 0, -0.4, 0, this.leftLeg
        );

        this.createPart(
            0.38, 0.22, 0.55,
            shoes, 0, -0.89, 0.1, this.leftLeg
        );

        // Pierna derecha.
        this.rightLeg = new THREE.Group();
        this.rightLeg.position.set(0.23, 1, 0);
        this.mesh.add(this.rightLeg);

        this.createPart(
            0.35, 0.75, 0.35,
            trousers, 0, -0.4, 0, this.rightLeg
        );

        this.createPart(
            0.38, 0.22, 0.55,
            shoes, 0, -0.89, 0.1, this.rightLeg
        );
    }

    // ANIMACIÓN DEL PERSONAJE.

    animate(delta, moving, running) {

        if (moving) {

            const speed = running ? 15 : 9; // Velocidad de animación.

            this.animationTime += delta * speed;

            const swing = Math.sin(this.animationTime) * 0.6;

            this.leftArm.rotation.x = swing;
            this.rightArm.rotation.x = -swing;

            this.leftLeg.rotation.x = -swing;
            this.rightLeg.rotation.x = swing;

        } else {

            // Recupera la postura de reposo.
            this.leftArm.rotation.x = 0;
            this.rightArm.rotation.x = 0;
            this.leftLeg.rotation.x = 0;
            this.rightLeg.rotation.x = 0;
        }
    }
}