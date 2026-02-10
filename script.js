// Scene setup
console.log("Script started!");
const scene = new THREE.Scene();
console.log("Scene created");
scene.background = new THREE.Color(0x87ceeb);
scene.fog = new THREE.Fog(0x87ceeb, 10, 50);

const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000,
);
camera.position.set(0, 2, 8);
camera.lookAt(0, 1, 0);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
const container = document.getElementById("canvas-container");
console.log("Canvas container:", container);
if (container) {
  container.appendChild(renderer.domElement);
  console.log("Canvas appended successfully");
  console.log("Canvas element:", renderer.domElement);
  console.log(
    "Canvas size:",
    renderer.domElement.width,
    "x",
    renderer.domElement.height,
  );
} else {
  console.error("Canvas container not found!");
}

// Lighting
const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
directionalLight.position.set(5, 10, 5);
directionalLight.castShadow = true;
scene.add(directionalLight);

// Ground
const groundGeometry = new THREE.PlaneGeometry(100, 100);
const groundMaterial = new THREE.MeshLambertMaterial({ color: 0x555555 });
const ground = new THREE.Mesh(groundGeometry, groundMaterial);
ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
scene.add(ground);

// GLTF Loader
const loader = new THREE.GLTFLoader();

// Variables for loaded models
let carGroup, boy, girl, truckGroup;
let modelsLoaded = 0;
const totalModels = 4;

console.log("Starting to load models...");

// Create temporary placeholder objects while models load
const tempCar = new THREE.Mesh(
  new THREE.BoxGeometry(2, 0.8, 1.2),
  new THREE.MeshLambertMaterial({ color: 0xff6b6b }),
);
tempCar.position.set(0, 0.5, 0);
tempCar.castShadow = true;

const tempBoy = new THREE.Mesh(
  new THREE.SphereGeometry(0.3, 16, 16),
  new THREE.MeshLambertMaterial({ color: 0x4ecdc4 }),
);
tempBoy.position.set(-0.4, 1.5, 0.3);
tempBoy.castShadow = true;

const tempGirl = new THREE.Mesh(
  new THREE.SphereGeometry(0.3, 16, 16),
  new THREE.MeshLambertMaterial({ color: 0xffb6c1 }),
);
tempGirl.position.set(-0.4, 1.5, -0.3);
tempGirl.castShadow = true;

const tempTruck = new THREE.Mesh(
  new THREE.BoxGeometry(3, 2, 2),
  new THREE.MeshLambertMaterial({ color: 0x2c3e50 }),
);
tempTruck.position.set(20, 1, 0);
tempTruck.castShadow = true;

// Set these as the initial objects
carGroup = new THREE.Group();
carGroup.add(tempCar);
carGroup.position.set(0, 0, 0);
scene.add(carGroup);

boy = tempBoy;
scene.add(boy);

girl = tempGirl;
scene.add(girl);

truckGroup = new THREE.Group();
truckGroup.add(tempTruck);
truckGroup.position.set(20, 0, 0);
scene.add(truckGroup);

console.log("Temporary objects created");

// Load Car
loader.load(
  "car.glb",
  (gltf) => {
    // Remove temp car
    scene.remove(carGroup);

    carGroup = gltf.scene;
    carGroup.position.set(0, 0, 0);
    carGroup.rotation.y = Math.PI; // Rotate 180 degrees to face forward
    carGroup.scale.set(1, 1, 1); // Adjust scale if needed
    carGroup.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
    scene.add(carGroup);
    modelsLoaded++;
    console.log("Car loaded and rotated");
  },
  undefined,
  (error) => {
    console.error("Error loading car:", error);
  },
);

// Load Man (Boy)
loader.load(
  "man.glb",
  (gltf) => {
    // Remove temp boy
    scene.remove(boy);

    boy = gltf.scene;
    boy.position.set(-0.4, 0.5, 0.3);
    boy.scale.set(0.5, 0.5, 0.5); // Adjust scale if needed
    boy.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true;
      }
    });
    scene.add(boy);
    modelsLoaded++;
    console.log("Man loaded");
  },
  undefined,
  (error) => {
    console.error("Error loading man:", error);
  },
);

// Load Woman (Girl)
loader.load(
  "woman.glb",
  (gltf) => {
    // Remove temp girl
    scene.remove(girl);

    girl = gltf.scene;
    girl.position.set(-0.4, 0.5, -0.3);
    girl.scale.set(0.5, 0.5, 0.5); // Adjust scale if needed
    girl.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true;
      }
    });
    scene.add(girl);
    modelsLoaded++;
    console.log("Woman loaded");
  },
  undefined,
  (error) => {
    console.error("Error loading woman:", error);
  },
);

// Load Truck
loader.load(
  "truck.glb",
  (gltf) => {
    // Remove temp truck
    scene.remove(truckGroup);

    truckGroup = gltf.scene;
    truckGroup.position.set(20, 0, 0);
    truckGroup.rotation.y = -Math.PI / 2; // Rotate 90 degrees to face left (towards car)
    truckGroup.scale.set(1.5, 1.5, 1.5); // Adjust scale if needed
    truckGroup.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
    scene.add(truckGroup);
    modelsLoaded++;
    console.log("Truck loaded");
  },
  undefined,
  (error) => {
    console.error("Error loading truck:", error);
  },
);

// Buildings
const buildings = [];
const buildingColors = [0x95e1d3, 0xf38181, 0xfce38a, 0x9896f1];

for (let i = 0; i < 20; i++) {
  const height = 3 + Math.random() * 5;
  const width = 1 + Math.random() * 1.5;
  const depth = 1 + Math.random() * 1.5;

  const building = new THREE.Mesh(
    new THREE.BoxGeometry(width, height, depth),
    new THREE.MeshLambertMaterial({
      color: buildingColors[Math.floor(Math.random() * buildingColors.length)],
    }),
  );

  const side = Math.random() > 0.5 ? 1 : -1;
  building.position.set(
    side * (5 + Math.random() * 3),
    height / 2,
    -10 - i * 5,
  );
  building.castShadow = true;
  building.receiveShadow = true;

  scene.add(building);
  buildings.push(building);
}

// Lyrics
const lyrics = [
  "Driving in your car...",
  "Oh please, don't drop me home",
  "Because it's not my home, it's their home",
  "And I'm welcome no more",
  "And if a double-decker bus crashes into us...",
  "To die by your side is such a heavenly way to die",
  "And if a ten tonne truck kills the both of us...",
  "The pleasure, the privilege is mine",
];

let currentLyric = 0;
const lyricsElement = document.getElementById("lyrics");

function showLyric(index) {
  if (index < lyrics.length) {
    lyricsElement.textContent = lyrics[index];
    lyricsElement.classList.add("show");
    setTimeout(() => {
      lyricsElement.classList.remove("show");
    }, 3500);
  }
}

// Animation states
let scene_state = "driving";
let time = 0;
let carSpeed = 0.08;
let boyVelocity = new THREE.Vector3();
let girlVelocity = new THREE.Vector3();
let carVelocity = new THREE.Vector3();
let truckSpeed = 0;

// Animation loop
function animate() {
  try {
    requestAnimationFrame(animate);
    time++;

    // Debug - log every 60 frames (1 second)
    if (time % 60 === 0) {
      console.log("Animating... time:", time, "scene_state:", scene_state);
    }

    // Rotate wheels (removed since we don't have wheels array anymore)
    // wheels.forEach((wheel) => {
    //   wheel.rotation.x += carSpeed * 2;
    // });

    if (scene_state === "driving") {
      // Move buildings
      buildings.forEach((building) => {
        building.position.z += carSpeed;
        if (building.position.z > 10) {
          building.position.z -= 110;
        }
      });

      // Keep boy and girl in car (only if models are loaded)
      if (boy && carGroup) {
        boy.position.x = carGroup.position.x - 0.4;
        boy.position.z = carGroup.position.z + 0.3;
      }
      if (girl && carGroup) {
        girl.position.x = carGroup.position.x - 0.4;
        girl.position.z = carGroup.position.z - 0.3;
      }

      // Show lyrics synced with music (60 frames = 1 second at 60fps)
      // Song starts at 0:35, so 0:46 = 11 seconds after start
      if (time === 660) showLyric(0); // "Driving in your car" at 0:46
      if (time === 900) showLyric(1); // "Oh, please don't drop me home" at 0:50
      if (time === 1140) showLyric(2); // "Because it's not my home..." at 0:54
      if (time === 1380) showLyric(3); // "And I'm welcome no more" at 0:58

      // Show crash lyric at 1:00
      if (time === 1500) {
        showLyric(4); // "And if a double-decker bus..." at 1:00
      }

      // Trigger crash at 1:06 (31 seconds after start = 1860 frames)
      // This gives truck 8 seconds to reach the car for impact at 1:14
      if (time > 1860) {
        scene_state = "crash";
        truckSpeed = -0.22; // Adjusted speed for precise timing
      }
    } else if (scene_state === "crash") {
      // Move truck towards car (only if loaded)
      if (truckGroup) {
        truckGroup.position.x += truckSpeed;
      }

      // Check collision - happens around 1:14 (39 seconds from start = 2340 frames)
      if (truckGroup && truckGroup.position.x < 3) {
        scene_state = "falling";
        showLyric(5); // "To die by your side..." at 1:14

        // Apply velocities
        carVelocity.set(-0.15, 0.1, 0.05);
        boyVelocity.set(-0.12, 0.15, 0.03);
        girlVelocity.set(-0.12, 0.15, -0.03);

        time = 0;
      }
    } else if (scene_state === "falling") {
      // Apply gravity and velocities
      carVelocity.y -= 0.005;
      boyVelocity.y -= 0.005;
      girlVelocity.y -= 0.005;

      if (carGroup) {
        carGroup.position.add(carVelocity);
        carGroup.rotation.x += 0.02;
        carGroup.rotation.z += 0.03;
      }

      if (boy) {
        boy.position.add(boyVelocity);
      }

      if (girl) {
        girl.position.add(girlVelocity);
      }

      // Check if hit ground
      if (carGroup && carGroup.position.y < 0) {
        carGroup.position.y = 0;
      }
      if (boy && boy.position.y < 0.3) {
        boy.position.y = 0.3;
        boyVelocity.set(0, 0, 0);
      }
      if (girl && girl.position.y < 0.3) {
        girl.position.y = 0.3;
        girlVelocity.set(0, 0, 0);
      }

      if (time > 120) {
        scene_state = "lying";
        time = 0;
        transitionToLying();
        showLyric(6); // "And if a ten-ton truck..." at 1:23
      }
    } else if (scene_state === "lying") {
      if (time === 240) showLyric(7); // Final lyric at 1:37
      if (time === 540) {
        // Show valentine popup at 1:46
        showValentinePopup();
      }
    }

    renderer.render(scene, camera);
  } catch (error) {
    console.error("Error in animate:", error);
  }
}

function transitionToLying() {
  // Change ground to grass
  ground.material.color.setHex(0x90ee90);

  // Position boy and girl lying on grass
  if (boy) {
    boy.position.set(-1, 0.3, 0);
    boy.rotation.z = Math.PI / 2; // Rotate to lie down
  }
  if (girl) {
    girl.position.set(1, 0.3, 0);
    girl.rotation.z = Math.PI / 2; // Rotate to lie down
  }

  // Add heart between them
  const heartGeometry = new THREE.SphereGeometry(0.3, 16, 16);
  const heart = new THREE.Mesh(
    heartGeometry,
    new THREE.MeshLambertMaterial({ color: 0xff1493 }),
  );
  heart.position.set(0, 1.5, 0);
  scene.add(heart);

  // Animate heart
  function animateHeart() {
    if (scene_state === "lying") {
      heart.rotation.y += 0.02;
      heart.position.y = 1.5 + Math.sin(Date.now() * 0.003) * 0.2;
      requestAnimationFrame(animateHeart);
    }
  }
  animateHeart();

  // Hide car and truck
  if (carGroup) carGroup.visible = false;
  if (truckGroup) truckGroup.visible = false;
  buildings.forEach((b) => (b.visible = false));

  // Change camera angle
  camera.position.set(0, 5, 5);
  camera.lookAt(0, 0, 0);
}

function showValentinePopup() {
  const popup = document.getElementById("valentine-popup");
  popup.classList.add("show");
}

// Button handler
document.getElementById("yes-button").addEventListener("click", () => {
  document.getElementById("valentine-popup").style.display = "none";
  const celebration = document.getElementById("celebration");
  celebration.classList.add("show");

  // Create floating hearts
  setInterval(() => {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.textContent = ["💕", "💖", "💗", "💝"][Math.floor(Math.random() * 4)];
    heart.style.left = Math.random() * window.innerWidth + "px";
    heart.style.bottom = "0px";
    heart.style.animationDelay = Math.random() * 2 + "s";
    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 4000);
  }, 200);
});

// Handle resize
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// Start button handler
const startButton = document.getElementById("start-button");
const startScreen = document.getElementById("start-screen");
const music = document.getElementById("background-music");

startButton.addEventListener("click", () => {
  // Hide start screen
  startScreen.classList.add("hidden");

  // Start music from 0:35 (35 seconds)
  music.currentTime = 35;
  music.play();

  // Start animation
  setTimeout(() => {
    startScreen.style.display = "none";
  }, 1000);
});

// Start animation (but scene won't be visible until start button is clicked)
console.log("Starting animation...");
showLyric(0);
animate();
