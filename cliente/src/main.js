import * as THREE from "three"; // Motor gráfico.
import { City } from "./world/City.js"; // Ciudad.
import { Player } from "./players/Player.js"; // Personaje.
import { PlayerController } from "./players/PlayerController.js"; // Controles.
import { CameraController } from "./players/CameraController.js"; // Cámara.

// 1. ESCENA PRINCIPAL.

const scene = new THREE.Scene();

scene.background = new THREE.Color(0x87CEEB); // Cielo azul.

scene.fog = new THREE.Fog(0x87CEEB, 70, 180); // Niebla ambiental.

// 2. CÁMARA.

const camera = new THREE.PerspectiveCamera(
    65,
    window.innerWidth / window.innerHeight,
    0.1,
    500
);

// 3. RENDERIZADOR.

const renderer = new THREE.WebGLRenderer({
    antialias: true
});

renderer.setSize(window.innerWidth, window.innerHeight);

renderer.setPixelRatio(
    Math.min(window.devicePixelRatio, 2)
);

renderer.shadowMap.enabled = true;

renderer.shadowMap.type = THREE.PCFSoftShadowMap;

document.getElementById("game").appendChild(
    renderer.domElement
);

// 4. ILUMINACIÓN GENERAL.

const ambientLight = new THREE.AmbientLight(
    0xFFFFFF, 1.5
);

scene.add(ambientLight);

// 5. ILUMINACIÓN SOLAR.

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

// 6. CREACIÓN DE LA CIUDAD.

const city = new City(scene);

// 7. CREACIÓN DEL PERSONAJE.

const player = new Player(
    scene, 0x00BFFF
); // Personaje con camiseta azul.

// 8. CONTROL DEL PERSONAJE.

const playerController = new PlayerController(player);

// 9. CONTROL DE LA CÁMARA.

const cameraController = new CameraController(
    camera, player
);

// 10. ACTUALIZACIÓN DE LA INTERFAZ.

document.getElementById("status").textContent =
    "Jugador preparado. ¡Explora la ciudad!";

// 11. CONTROL DEL TIEMPO.

const clock = new THREE.Clock(); // Controla el tiempo entre fotogramas.

// 12. ADAPTACIÓN A LA VENTANA.

window.addEventListener("resize", () => {

    camera.aspect = window.innerWidth / window.innerHeight;

    camera.updateProjectionMatrix();

    renderer.setSize(
        window.innerWidth,
        window.innerHeight
    );
});

// 13. BUCLE PRINCIPAL DEL VIDEOJUEGO.

function animate() {

    requestAnimationFrame(animate);

    const delta = Math.min(clock.getDelta(), 0.05);

    playerController.update(delta); // Actualiza el movimiento.

    cameraController.update(delta); // Actualiza la cámara.

    renderer.render(scene, camera); // Dibuja el videojuego.
}

animate(); // Inicia el videojuego.