import * as THREE from "three"; // Importa Three.js.
import { City } from "./world/City.js"; // Importa nuestra ciudad.

// 1. ESCENA PRINCIPAL.

const scene = new THREE.Scene(); // Crea el mundo tridimensional.

scene.background = new THREE.Color(0x87CEEB); // Cielo azul.

scene.fog = new THREE.Fog(
    0x87CEEB, 100, 220
); // Niebla para dar profundidad.

// 2. CÁMARA.

const camera = new THREE.PerspectiveCamera(
    60, // Campo de visión.
    window.innerWidth / window.innerHeight, // Proporción.
    0.1, // Distancia mínima visible.
    500 // Distancia máxima visible.
);

camera.position.set(85, 75, 85); // Posición panorámica.

camera.lookAt(0, 0, 0); // Mira al centro de la ciudad.

// 3. RENDERIZADOR.

const renderer = new THREE.WebGLRenderer({
    antialias: true // Suaviza los bordes.
});

renderer.setSize(
    window.innerWidth,
    window.innerHeight
); // Adapta el tamaño a la pantalla.

renderer.setPixelRatio(
    Math.min(window.devicePixelRatio, 2)
); // Limita la densidad de píxeles para mejorar el rendimiento.

renderer.shadowMap.enabled = true; // Activa las sombras.

renderer.shadowMap.type = THREE.PCFSoftShadowMap; // Sombras suaves.

document.getElementById("game").appendChild(
    renderer.domElement
); // Inserta el canvas en el HTML.

// 4. ILUMINACIÓN GENERAL.

const ambientLight = new THREE.AmbientLight(
    0xFFFFFF, 1.5
); // Luz ambiental blanca.

scene.add(ambientLight);

// 5. ILUMINACIÓN SOLAR.

const sun = new THREE.DirectionalLight(
    0xFFFFFF, 2.5
); // Simula la luz del sol.

sun.position.set(40, 80, 30);

sun.castShadow = true;

sun.shadow.mapSize.set(2048, 2048); // Resolución de sombras.

sun.shadow.camera.left = -65;
sun.shadow.camera.right = 65;
sun.shadow.camera.top = 65;
sun.shadow.camera.bottom = -65;
sun.shadow.camera.far = 200;

scene.add(sun);

// 6. CREACIÓN DE LA CIUDAD.

const city = new City(scene); // Instancia nuestra clase City.

document.getElementById("status").textContent =
    "Ciudad 3D cargada correctamente";

// 7. ADAPTACIÓN AL TAMAÑO DE LA VENTANA.

window.addEventListener("resize", () => {

    camera.aspect =
        window.innerWidth / window.innerHeight;

    camera.updateProjectionMatrix(); // Actualiza la cámara.

    renderer.setSize(
        window.innerWidth,
        window.innerHeight
    );
});

// 8. BUCLE PRINCIPAL DEL VIDEOJUEGO.

function animate() {

    requestAnimationFrame(animate); // Solicita el siguiente fotograma.

    renderer.render(scene, camera); // Dibuja la escena.
}

animate(); // Inicia el bucle del videojuego.