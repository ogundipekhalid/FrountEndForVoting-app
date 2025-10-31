
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('canvas'), alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);

camera.position.z = 60;

const hands = [];
const stamps = [];
const objectCount = 20;

// Hand geometry (simplified as a box for representation)
const handGeometry = new THREE.BoxGeometry(1, 0.5, 0.2);
const handMaterial = new THREE.MeshBasicMaterial({ color: 0x00e676 });

// Stamp geometry (simplified as a plane)
const stampGeometry = new THREE.PlaneGeometry(1, 1);
const stampMaterial = new THREE.MeshBasicMaterial({ color: 0x00b0ff, side: THREE.DoubleSide });

for (let i = 0; i < objectCount; i++) {
    // Hands
    const hand = new THREE.Mesh(handGeometry, handMaterial);
    hand.position.set(
        (Math.random() - 0.5) * 80,
        (Math.random() - 0.5) * 80,
        (Math.random() - 0.5) * 80
    );
    hand.rotation.set(
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        Math.random() * Math.PI
    );
    hand.velocity = new THREE.Vector3(
        (Math.random() - 0.5) * 0.05,
        (Math.random() - 0.5) * 0.05,
        (Math.random() - 0.5) * 0.05
    );
    scene.add(hand);
    hands.push(hand);

    // Stamps
    const stamp = new THREE.Mesh(stampGeometry, stampMaterial);
    stamp.position.set(
        (Math.random() - 0.5) * 80,
        (Math.random() - 0.5) * 80,
        (Math.random() - 0.5) * 80
    );
    stamp.rotation.set(
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        Math.random() * Math.PI
    );
    stamp.velocity = new THREE.Vector3(
        (Math.random() - 0.5) * 0.05,
        (Math.random() - 0.5) * 0.05,
        (Math.random() - 0.5) * 0.05
    );
    scene.add(stamp);
    stamps.push(stamp);
}

// Lines to connect hands and stamps
const lines = [];
const lineMaterial = new THREE.LineBasicMaterial({ color: 0xffffff, opacity: 0.3, transparent: true });

function updateLines() {
    lines.forEach(line => scene.remove(line));
    lines.length = 0;

    for (let i = 0; i < hands.length; i++) {
        for (let j = 0; j < stamps.length; j++) {
            const distance = hands[i].position.distanceTo(stamps[j].position);
            if (distance < 15) {
                const geometry = new THREE.BufferGeometry().setFromPoints([
                    hands[i].position,
                    stamps[j].position
                ]);
                const line = new THREE.Line(geometry, lineMaterial);
                scene.add(line);
                lines.push(line);
            }
        }
    }
}

function animate() {
    requestAnimationFrame(animate);

    hands.forEach(hand => {
        hand.position.add(hand.velocity);
        hand.rotation.x += 0.01;
        hand.rotation.y += 0.01;
        if (hand.position.x < -40 || hand.position.x > 40) hand.velocity.x *= -1;
        if (hand.position.y < -40 || hand.position.y > 40) hand.velocity.y *= -1;
        if (hand.position.z < -40 || hand.position.z > 40) hand.velocity.z *= -1;
    });

    stamps.forEach(stamp => {
        stamp.position.add(stamp.velocity);
        stamp.rotation.z += 0.02;
        if (stamp.position.x < -40 || stamp.position.x > 40) stamp.velocity.x *= -1;
        if (stamp.position.y < -40 || stamp.position.y > 40) stamp.velocity.y *= -1;
        if (stamp.position.z < -40 || stamp.position.z > 40) stamp.velocity.z *= -1;
    });

    updateLines();
    renderer.render(scene, camera);
}

animate();

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});
