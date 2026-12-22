import * as THREE from "three";

import { City } from "./world/City.js";
import { Player } from "./players/Player.js";
import { PlayerController } from "./players/PlayerController.js";
import { CameraController } from "./players/CameraController.js";
import { NetworkManager } from "./network/NetworkManager.js";
import { CoinManager } from "./world/CoinManager.js";
import { AudioManager } from "./ui/AudioManager.js";
import { createGameUI } from "./ui/GameUI.js";

// ESCENA TRIDIMENSIONAL

const scene = new THREE.Scene();

scene.background = new THREE.Color(0x87CEEB);
scene.fog = new THREE.Fog(0x87CEEB, 70, 180);

// CÁMARA

const camera = new THREE.PerspectiveCamera(
    65,
    window.innerWidth / window.innerHeight,
    0.1,
    500
);

// MOTOR GRÁFICO

const renderer = new THREE.WebGLRenderer({
    antialias: true
});

renderer.setSize(
    window.innerWidth,
    window.innerHeight
);

renderer.setPixelRatio(
    Math.min(window.devicePixelRatio, 2)
);

renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

document.getElementById("game").appendChild(
    renderer.domElement
);

// ILUMINACIÓN

const ambientLight = new THREE.AmbientLight(
    0xFFFFFF, 1.5
);

scene.add(ambientLight);

const sun = new THREE.DirectionalLight(
    0xFFFFFF, 2.5
);

sun.position.set(40, 80, 30);
sun.castShadow = true;

sun.shadow.mapSize.set(2048, 2048);

sun.shadow.camera.left = -65;
sun.shadow.camera.right = 65;
sun.shadow.camera.top = 65;
sun.shadow.camera.bottom = -65;
sun.shadow.camera.far = 200;

scene.add(sun);

// CREACIÓN DE LA CIUDAD

const city = new City(scene);

console.log(
    "Obstáculos registrados:",
    city.collisionManager.getObstacleCount()
);

// CREACIÓN DEL JUGADOR

const player = new Player(scene, 0x00BFFF);

// CONTROL DEL JUGADOR Y CÁMARA

const playerController = new PlayerController(
    player,
    city.collisionManager
);

const cameraController = new CameraController(
    camera,
    player
);

// COMUNICACIÓN MULTIJUGADOR

const networkManager = new NetworkManager(
    scene,
    player,
    playerController
);

// SISTEMA DE MONEDAS

const coinManager = new CoinManager(
    scene,
    networkManager
);

// SISTEMA DE AUDIO

const audioManager = new AudioManager();

// INTERFAZ GRÁFICA PHASER 3

const gameUI = createGameUI(
    networkManager,
    audioManager
);

// CONEXIÓN AL SERVIDOR

networkManager.connect();

// RELOJ DEL VIDEOJUEGO

const clock = new THREE.Clock();

// ADAPTACIÓN DEL TAMAÑO DE LA VENTANA

window.addEventListener("resize", () => {

    camera.aspect =
        window.innerWidth / window.innerHeight;

    camera.updateProjectionMatrix();

    renderer.setSize(
        window.innerWidth,
        window.innerHeight
    );
});

// BUCLE PRINCIPAL DEL VIDEOJUEGO

function animate() {

    requestAnimationFrame(animate);

    const delta = Math.min(clock.getDelta(), 0.05);

    playerController.update(delta); // Movimiento.

    networkManager.update(delta); // Multijugador.

    coinManager.update(delta); // Monedas.

    cameraController.update(delta); // Cámara.

    renderer.render(scene, camera); // Renderizado 3D.
}

animate();