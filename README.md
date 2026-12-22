# COLOR CITY ONLINE
**Versión: 1.0.0**

**Estado: Proyecto académico funcional.**

**Fecha de finalización: 22 de diciembre de 2026.**

## 1. Descripción del proyecto

Color City Online es un videojuego tridimensional multijugador
en el que los participantes pueden explorar una ciudad virtual,
recoger monedas, conseguir puntos y competir con otros jugadores.

Proyecto desarrollado para la asignatura de Programación
Multimedia y Dispositivos Móviles de DAM.

Curso académico 2026/2027.

## 2. Objetivo del videojuego

Explorar libremente la ciudad, recoger monedas y conseguir
la mayor puntuación posible.

La primera misión consiste en recoger cinco monedas.

Cada moneda proporciona diez puntos y reaparece después
de quince segundos.

## 3. Tecnologías utilizadas

- JavaScript.
- HTML5.
- CSS3.
- Three.js 0.170.0.
- Phaser 3.90.0.
- Colyseus 0.18.12.
- Colyseus SDK 0.18.10.
- Express 4.22.3.
- Vite 8.4.5.
- Node.js 26.15.1.
- npm.
- Web Audio API.
- Git y GitHub.

## 4. Arquitectura del proyecto

El proyecto se divide en dos partes:

### Cliente

Responsable de representar la ciudad tridimensional,
los personajes, los movimientos, las monedas, la interfaz
gráfica y los efectos sonoros.

### Servidor

Responsable de gestionar las salas multijugador,
los jugadores conectados, la validación de movimientos,
las monedas y las puntuaciones.

La comunicación entre cliente y servidor se realiza
mediante WebSockets y Colyseus.

## 5. Instalación

Requisitos previos:

- Node.js compatible con las dependencias del proyecto.
- Versión utilizada durante el desarrollo: Node.js 26.15.1.
- npm.
- Git.
- Navegador web compatible con WebGL.

Clonar el repositorio:

```bash
git clone https://github.com/Bonisbk/color-city-online.git
cd color-city-online
```

Instalar las dependencias del servidor:

```bash
npm ci --prefix servidor
```

Instalar las dependencias del cliente:

```bash
npm ci --prefix cliente
```

En Windows PowerShell se puede utilizar npm.cmd
en lugar de npm.

## 6. Ejecución del videojuego

Abrir dos terminales en la carpeta raíz del proyecto.

Terminal 1 - Servidor:

```bash
npm run dev --prefix servidor
```

Dirección del servidor:

http://127.0.0.1:2567

Terminal 2 - Cliente:

```bash
npm run dev --prefix cliente
```

Dirección del videojuego:

http://127.0.0.1:5173

Abrir la dirección del cliente en el navegador.

Para comprobar el funcionamiento multijugador,
abrir dos ventanas del navegador en el mismo ordenador.

## 7. Controles

| Tecla | Acción |
|-------|--------|
| W / Flecha arriba | Avanzar |
| S / Flecha abajo | Retroceder |
| A / Flecha izquierda | Desplazarse a la izquierda |
| D / Flecha derecha | Desplazarse a la derecha |
| SHIFT | Correr |
| ESPACIO | Saltar |
| M | Activar o desactivar el sonido |

## 8. Funcionalidades

- Ciudad tridimensional explorable.
- Edificios de diferentes colores.
- Calles, árboles, parque y fuente.
- Personajes tridimensionales animados.
- Movimiento, carrera y salto.
- Cámara de seguimiento.
- Sistema de colisiones.
- Salas de hasta diez jugadores.
- Sincronización de personajes.
- Identificación de jugadores mediante nombres y colores.
- Veinte monedas coleccionables.
- Puntuación gestionada por el servidor.
- Reaparición automática de monedas.
- Clasificación de jugadores.
- Misiones y barra de progreso.
- Interfaz gráfica mediante Phaser 3.
- Música y efectos sonoros originales.

## 9. Distribución de responsabilidades

Three.js:
Representación de la ciudad y los personajes en 3D.

Phaser 3:
Interfaz gráfica, puntuaciones, clasificación,
misiones y detección de la tecla de sonido.

Colyseus:
Comunicación multijugador y sincronización
del estado compartido.

Node.js y Express:
Ejecución del servidor y comprobación de su estado.

Web Audio API:
Generación de música y efectos sonoros.

Vite:
Entorno de desarrollo y compilación del cliente.

## 10. Pruebas

Prueba de conexión multijugador:

```bash
node cliente/test-multijugador.mjs
```

Compilación del cliente:

```bash
npm run build --prefix cliente
```

El proyecto ha sido comprobado mediante pruebas
funcionales de movimiento, colisiones, conexiones,
monedas, puntuaciones, interfaz y sonido.

## 11. Limitaciones actuales

- Ejecución multijugador en entorno local.
- Puntuaciones no persistentes al cerrar la sala.
- Controles principalmente mediante teclado.
- Clasificación de los cuatro primeros jugadores.
- Validación básica de movimientos en el servidor.
- Optimización del tamaño de JavaScript pendiente.
- Dependencias del servidor pendientes de revisión
  de seguridad antes de un despliegue público.

## 12. Posibles mejoras futuras

- Incorporación de vehículos.
- Nuevas misiones y escenarios.
- Personalización de personajes.
- Controles táctiles para dispositivos móviles.
- Persistencia de puntuaciones.
- Despliegue del servidor en Internet.

## 13. Repositorio

https://github.com/Bonisbk/color-city-online

## 14. Autoría

Proyecto académico desarrollado por Boni.

La ciudad, los personajes y los sonidos se generan
mediante código, sin utilizar recursos gráficos
ni musicales de GTA.