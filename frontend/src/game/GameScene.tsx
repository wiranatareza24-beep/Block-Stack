import * as THREE from 'three';
import React, { useEffect, useRef } from 'react';

const GameScene = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    console.log("🎮 Game Engine Memulai...");

    // --- 1. SETTING DUNIA ---
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0b0e14);

    const width = mountRef.current.clientWidth;
    const height = 500;
    const aspect = width / height;
    const d = 5;
    const camera = new THREE.OrthographicCamera(-d * aspect, d * aspect, d, -d, -10, 1000);
    camera.position.set(10, 10, 10);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(width, height);
    mountRef.current.appendChild(renderer.domElement);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);
    const dirLight = new THREE.DirectionalLight(0xffffff, 0.8);
    dirLight.position.set(0, 5, 5);
    scene.add(dirLight);

    // --- 2. GAME VARIABLES ---
    let stack: THREE.Mesh[] = [];
    let speed = 0.08;
    let direction = 1;
    let gameActive = true;

    // Fungsi createBlock yang bisa menerima ukuran custom
    const createBlock = (y: number, x: number, width: number, depth: number, color: number) => {
      const geometry = new THREE.BoxGeometry(width, 1, depth);
      const material = new THREE.MeshStandardMaterial({ color });
      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.set(x, y, 0);
      scene.add(mesh);
      return mesh;
    };

    // Alas awal
    const base = createBlock(0, 0, 3, 3, 0x00f2ff);
    stack.push(base);

    // Balok pertama yang bergerak
    let currentBlock = createBlock(1, -5, 3, 3, 0xff00e5);

    // --- 3. ANIMASI ---
    const animate = () => {
      if (!gameActive) return;
      requestAnimationFrame(animate);

      currentBlock.position.x += speed * direction;
      if (Math.abs(currentBlock.position.x) > 5) {
        direction *= -1;
      }

      renderer.render(scene, camera);
    };

    animate();

    // --- 4. LOGIKA SLICING (POTONG BALOK) ---
    const handleStack = (e?: any) => {
      if (e) e.preventDefault();
      if (!gameActive) return;

      const top = stack[stack.length - 1]; // Balok di bawahnya
      const diff = currentBlock.position.x - top.position.x; // Selisih posisi
      
      // Ambil ukuran lebar balok saat ini
      const currentWidth = (currentBlock.geometry as THREE.BoxGeometry).parameters.width;
      
      // Hitung lebar baru setelah dipotong
      const newWidth = currentWidth - Math.abs(diff);

      if (newWidth <= 0) {
        console.log("💀 GAME OVER");
        gameActive = false;
        alert("GAME OVER! Skor: " + (stack.length - 1));
        window.location.reload();
        return;
      }

      // --- PROSES PEMOTONGAN ---
      // Update ukuran balok yang baru saja diletakkan
      currentBlock.geometry.dispose(); // Hapus memori geometry lama
      currentBlock.geometry = new THREE.BoxGeometry(newWidth, 1, 3);
      
      // Geser posisinya agar pas berada di atas balok bawah (Slicing effect)
      currentBlock.position.x = top.position.x + diff / 2;
      
      // Masukkan ke tumpukan
      stack.push(currentBlock);
      
      // Efek Kamera naik
      camera.position.y += 1;

      // Munculkan balok baru di atasnya dengan ukuran yang sudah mengecil
      const newY = stack.length;
      const nextColor = new THREE.Color(`hsl(${newY * 30 + 200}, 100%, 50%)`);
      
      // Balok baru mulai dari posisi -5 lagi, tapi lebar = newWidth
      currentBlock = createBlock(newY, -5, newWidth, 3, nextColor.getHex());
      
      speed += 0.005;
    };

    // --- 5. EVENT LISTENERS ---
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space') handleStack();
    };

    window.addEventListener('keydown', handleKeyDown);
    mountRef.current.addEventListener('mousedown', handleStack);

    return () => {
      gameActive = false;
      window.removeEventListener('keydown', handleKeyDown);
      mountRef.current?.removeEventListener('mousedown', handleStack);
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="relative w-full h-full group">
      <div ref={mountRef} className="w-full h-full cursor-pointer" />
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 pointer-events-none text-center">
        <p className="text-white/30 text-[10px] font-bold tracking-[0.3em] uppercase">
          Click screen or Space to stack
        </p>
      </div>
    </div>
  );
};

export default GameScene;