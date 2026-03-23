import * as THREE from 'https://unpkg.com/three@0.154.0/build/three.module.js';

// Crear la escena, cámara y renderizador
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// Crear geometría y material para el triángulo (Cono de 3 lados)
const geometryTri = new THREE.ConeGeometry(1, 2, 3);
const materialTri = new THREE.MeshStandardMaterial({ color: 0x33BB77 });
const triangle = new THREE.Mesh(geometryTri, materialTri);
triangle.position.x = -4; // Posicionado a la izquierda
scene.add(triangle);

// Crear geometría y material para la dona café (Torus)
const geometryDonut = new THREE.TorusGeometry(0.7, 0.3, 16, 100);
const materialDonut = new THREE.MeshStandardMaterial({ color: 0x8B4513 }); // Café
const donut = new THREE.Mesh(geometryDonut, materialDonut);
donut.position.x = 0; // Posicionado al centro
scene.add(donut);

// Crear geometría y material para el dodecaedro
const geometryDodeca = new THREE.DodecahedronGeometry(1);
const materialDodeca = new THREE.MeshStandardMaterial({ color: 0xBB3377 });
const dodecahedron = new THREE.Mesh(geometryDodeca, materialDodeca);
dodecahedron.position.x = 4; // Posicionado a la derecha
scene.add(dodecahedron);

// Agregar una luz direccional y ajustar su posición
const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
directionalLight.position.set(5, 5, 5).normalize();
scene.add(directionalLight);

// Posicionar la cámara (un poco más atrás para ver las 3 figuras)
camera.position.z = 7;

// Función de animación con rotación y renderizado
function animate() {
    // Rotación del triángulo
    triangle.rotation.x += 0.01;
    triangle.rotation.y += 0.1;

    // Rotación de la dona
    donut.rotation.x += 0.01;
    donut.rotation.y += 0.3;

    // Rotación del dodecaedro
    dodecahedron.rotation.x += 0.01;
    dodecahedron.rotation.y += 0.01;

    renderer.render(scene, camera);
}

// Iniciar la animación
renderer.setAnimationLoop(animate);