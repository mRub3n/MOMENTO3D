import { Suspense, useRef, useEffect } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { OrbitControls, Center, useGLTF, Environment, Html, ContactShadows, Stage } from "@react-three/drei";
import { Loader2 } from "lucide-react";
import * as THREE from "three";

function LoadingSpinner() {
  return (
    <Html center>
      <div className="flex flex-col items-center gap-3">
        <Loader2 className="h-8 w-8 text-accent animate-spin" />
        <p className="text-sm text-muted-foreground font-sans">Loading model…</p>
      </div>
    </Html>
  );
}

function Model({ url }: { url: string }) {
  const { scene } = useGLTF(url);

  useEffect(() => {
    // Ensure all materials are properly lit and visible
    scene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        if (mesh.material) {
          const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
          materials.forEach((mat) => {
            if ((mat as THREE.MeshStandardMaterial).isMeshStandardMaterial) {
              const stdMat = mat as THREE.MeshStandardMaterial;
              stdMat.envMapIntensity = 2;
              stdMat.needsUpdate = true;
            }
          });
        }
        // Enable shadows
        mesh.castShadow = true;
        mesh.receiveShadow = true;
      }
    });
  }, [scene]);

  return <primitive object={scene} />;
}

interface ModelViewerProps {
  modelUrl: string;
}

export default function ModelViewer({ modelUrl }: ModelViewerProps) {
  return (
    <div className="w-full h-full min-h-[400px] relative rounded-2xl overflow-hidden">
      <Canvas
        camera={{ fov: 40, near: 0.01, far: 200 }}
        gl={{
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.0,
          preserveDrawingBuffer: true,
        }}
        dpr={[1, 2]}
        style={{ background: "linear-gradient(180deg, #F0EBE3 0%, #E8E0D5 50%, #DDD5C8 100%)" }}
      >
        <Suspense fallback={<LoadingSpinner />}>
          {/* Stage component handles lighting, centering, and scaling automatically */}
          <Stage
            intensity={1}
            environment="studio"
            shadows={{ type: "contact", opacity: 0.4, blur: 2 }}
            adjustCamera={1.5}
          >
            <Model url={modelUrl} />
          </Stage>
        </Suspense>

        {/* Controls */}
        <OrbitControls
          enablePan={true}
          enableZoom={true}
          enableRotate={true}
          minPolarAngle={Math.PI / 6}
          maxPolarAngle={Math.PI / 1.5}
          autoRotate
          autoRotateSpeed={1.2}
          makeDefault
        />
      </Canvas>

      {/* Interaction hint */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 pointer-events-none">
        <p className="text-[11px] text-muted-foreground/60 font-mono tracking-wider uppercase">
          Drag to rotate · Scroll to zoom
        </p>
      </div>
    </div>
  );
}
