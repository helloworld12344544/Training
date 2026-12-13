import { Suspense, useEffect, useMemo } from "react";
import { Canvas, useLoader, useThree } from "@react-three/fiber";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import type { Group } from "three";

const MODEL_URL = "https://raw.githubusercontent.com/Nirmitee-tech/human-autonomy/main/packages/human-body/assets/male/muscles.glb";

function CameraControls() {
  const { camera, gl } = useThree();
  useEffect(() => {
    const controls = new OrbitControls(camera, gl.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.minDistance = 1.4;
    controls.maxDistance = 8;
    controls.target.set(0, 0.85, 0);
    controls.update();
    return () => controls.dispose();
  }, [camera, gl]);
  return null;
}

function MuscleModel({ onSelect }: { onSelect: (name: string) => void }) {
  const gltf = useLoader(GLTFLoader, MODEL_URL);
  const model = useMemo(() => {
    const clone = gltf.scene.clone(true) as Group;
    clone.traverse((node) => {
      if ((node as { isMesh?: boolean }).isMesh) {
        const mesh = node as Group & { castShadow: boolean; receiveShadow: boolean };
        mesh.castShadow = true;
        mesh.receiveShadow = true;
      }
    });
    return clone;
  }, [gltf]);

  return <primitive object={model} onClick={(event: { stopPropagation: () => void; object: { name?: string; parent?: { name?: string } } }) => {
    event.stopPropagation();
    onSelect(event.object.name || event.object.parent?.name || "Анатомическая структура");
  }} />;
}

export function AnatomyViewer({ onSelect }: { onSelect: (name: string) => void }) {
  return <Canvas camera={{ position: [0, 0.9, 3.8], fov: 38 }} dpr={[1, 1.7]}>
    <color attach="background" args={["#111a14"]} />
    <ambientLight intensity={1.35} />
    <directionalLight position={[3, 5, 4]} intensity={2.2} />
    <directionalLight position={[-3, 2, -3]} intensity={1.1} />
    <CameraControls />
    <Suspense fallback={null}>
      <MuscleModel onSelect={onSelect} />
    </Suspense>
  </Canvas>;
}
