'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface Interactive3DProps {
  shape?: 'icosahedron' | 'torus' | 'dodecahedron' | 'octahedron' | 'torusKnot' | 'cone' | 'sphere' | 'tetrahedron';
  color?: string;
}

const Interactive3D = ({ shape = 'icosahedron', color = '#87CEEB' }: Interactive3DProps) => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    const currentMount = mountRef.current;
    let animationFrameId: number;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(75, currentMount.clientWidth / currentMount.clientHeight, 0.1, 1000);
    camera.position.z = 3.5;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    currentMount.appendChild(renderer.domElement);
    
    // Enhanced Lighting
    scene.add(new THREE.AmbientLight(0xffffff, 0.5));
    const dirLight = new THREE.DirectionalLight(0xffffff, 1.5);
    dirLight.position.set(5, 10, 7.5);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.width = 2048;
    dirLight.shadow.mapSize.height = 2048;
    dirLight.shadow.camera.near = 0.5;
    dirLight.shadow.camera.far = 50;
    scene.add(dirLight);

    const pointLight = new THREE.PointLight(color, 2, 10);
    pointLight.position.set(-5, -5, 5);
    scene.add(pointLight);

    let geometry: THREE.BufferGeometry;
    switch (shape) {
      case 'torus':
        geometry = new THREE.TorusGeometry(1, 0.4, 32, 100);
        break;
      case 'dodecahedron':
        geometry = new THREE.DodecahedronGeometry(1.2);
        break;
      case 'octahedron':
        geometry = new THREE.OctahedronGeometry(1.3);
        break;
      case 'torusKnot':
        geometry = new THREE.TorusKnotGeometry(0.8, 0.35, 128, 16);
        break;
      case 'cone':
        geometry = new THREE.ConeGeometry(1, 2, 32);
        break;
      case 'sphere':
        geometry = new THREE.SphereGeometry(1.2, 64, 64);
        break;
      case 'tetrahedron':
        geometry = new THREE.TetrahedronGeometry(1.5);
        break;
      case 'icosahedron':
      default:
        geometry = new THREE.IcosahedronGeometry(1.5, 1);
    }
    
    // Hyper-realistic material
    const material = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(color),
      metalness: 0.8,
      roughness: 0.1,
      clearcoat: 0.8,
      clearcoatRoughness: 0.2,
      reflectivity: 0.9,
      envMapIntensity: 0.7
    });

    const mesh = new THREE.Mesh(geometry, material);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    scene.add(mesh);

    let mouseX = 0;
    let mouseY = 0;

    const onMouseMove = (event: MouseEvent) => {
      if (!currentMount) return;
      const rect = currentMount.getBoundingClientRect();
      mouseX = ((event.clientX - rect.left) / currentMount.clientWidth) * 2 - 1;
      mouseY = -((event.clientY - rect.top) / currentMount.clientHeight) * 2 + 1;
    };
    currentMount.addEventListener('mousemove', onMouseMove);

    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      mesh.rotation.y = elapsedTime * 0.15;
      mesh.rotation.x = elapsedTime * 0.1;
      
      camera.position.x += (mouseX * 0.7 - camera.position.x) * 0.05;
      camera.position.y += (-mouseY * 0.7 - camera.position.y) * 0.05;
      camera.lookAt(scene.position);

      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!currentMount) return;
      camera.aspect = currentMount.clientWidth / currentMount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (currentMount) {
        currentMount.removeEventListener('mousemove', onMouseMove);
        currentMount.removeChild(renderer.domElement);
      }
      geometry.dispose();
      material.dispose();
      cancelAnimationFrame(animationFrameId);
    };
  }, [shape, color]);

  return <div ref={mountRef} className="w-full h-full cursor-pointer" />;
};

export default Interactive3D;
