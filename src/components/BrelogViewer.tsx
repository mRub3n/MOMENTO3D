import { Suspense, useRef, useEffect, useMemo, useCallback, useState } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import {
  OrbitControls,
  useGLTF,
  Environment,
  Html,
  ContactShadows,
  Stage,
  Text3D,
  Center,
} from "@react-three/drei";
import { Loader2, Download } from "lucide-react";
import * as THREE from "three";
import { Brush, Evaluator, ADDITION } from "three-bvh-csg";
import { STLExporter } from "three/examples/jsm/exporters/STLExporter.js";

// ─── Loading Spinner ────────────────────────────────────────────────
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

// ─── Base Model ─────────────────────────────────────────────────────
function BaseModel({
  url,
  scaleX,
  scaleY,
  scaleZ,
  bodyColor,
  groupRef,
}: {
  url: string;
  scaleX: number;
  scaleY: number;
  scaleZ: number;
  bodyColor: string;
  groupRef: React.RefObject<THREE.Group>;
}) {
  const { scene } = useGLTF(url);
  const clonedScene = useMemo(() => scene.clone(true), [scene]);

  useEffect(() => {
    clonedScene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
        materials.forEach((mat) => {
          if ((mat as THREE.MeshStandardMaterial).isMeshStandardMaterial) {
            const stdMat = (mat as THREE.MeshStandardMaterial).clone();
            stdMat.color.set(bodyColor);
            stdMat.envMapIntensity = 2;
            stdMat.needsUpdate = true;
            mesh.material = stdMat;
          }
        });
        mesh.castShadow = true;
        mesh.receiveShadow = true;
      }
    });
  }, [clonedScene, bodyColor]);

  return (
    <group ref={groupRef} scale={[scaleX, scaleY, scaleZ]}>
      <primitive object={clonedScene} />
    </group>
  );
}

// ─── Text3D Overlay ─────────────────────────────────────────────────
function TextOverlay({
  text,
  textSize,
  textDepth,
  textColor,
  modelUrl,
  textRef,
}: {
  text: string;
  textSize: number;
  textDepth: number;
  textColor: string;
  modelUrl: string;
  textRef: React.RefObject<THREE.Group>;
}) {
  const { scene } = useGLTF(modelUrl);
  const textMeshRef = useRef<THREE.Mesh>(null);

  // Find the anchor node "Ancora_Text" in the model, or fall back to bounding box center
  const anchorPosition = useMemo(() => {
    let anchorPos: THREE.Vector3 | null = null;
    scene.traverse((child) => {
      if (child.name === "Ancora_Text") {
        child.updateWorldMatrix(true, false);
        anchorPos = new THREE.Vector3();
        anchorPos.setFromMatrixPosition(child.matrixWorld);
      }
    });
    if (anchorPos) return anchorPos;

    // Fallback: center of the model's top face
    const box = new THREE.Box3().setFromObject(scene);
    const center = box.getCenter(new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3());
    return new THREE.Vector3(center.x, center.y + size.y / 2, center.z);
  }, [scene]);

  // Center text horizontally after geometry is created
  useEffect(() => {
    if (textMeshRef.current && textMeshRef.current.geometry) {
      textMeshRef.current.geometry.computeBoundingBox();
      const bbox = textMeshRef.current.geometry.boundingBox;
      if (bbox) {
        const textWidth = bbox.max.x - bbox.min.x;
        const textHeight = bbox.max.z - bbox.min.z;
        // Center text on the anchor point (X centered, Z centered)
        textMeshRef.current.position.x = anchorPosition.x - textWidth / 2;
        textMeshRef.current.position.z = anchorPosition.z - textHeight / 2;
      }
    }
  });

  if (!text.trim()) return null;

  // Model is in millimeters — use textSize directly as mm units
  const sizeInUnits = textSize;
  const depthInUnits = textDepth;

  return (
    <group ref={textRef}>
      <Text3D
        ref={textMeshRef}
        font="/fonts/helvetiker_regular.typeface.json"
        size={sizeInUnits}
        height={depthInUnits}
        bevelEnabled={false}
        position={[anchorPosition.x, anchorPosition.y, anchorPosition.z]}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        {text}
        <meshStandardMaterial
          color={textColor}
          metalness={0.1}
          roughness={0.4}
        />
      </Text3D>
    </group>
  );
}

// ─── Scene Content ──────────────────────────────────────────────────
function SceneContent({
  modelUrl,
  scaleX,
  scaleY,
  scaleZ,
  customText,
  textSize,
  textDepth,
  bodyColor,
  textColor,
  sceneGroupRef,
  modelGroupRef,
  textGroupRef,
}: {
  modelUrl: string;
  scaleX: number;
  scaleY: number;
  scaleZ: number;
  customText: string;
  textSize: number;
  textDepth: number;
  bodyColor: string;
  textColor: string;
  sceneGroupRef: React.RefObject<THREE.Group>;
  modelGroupRef: React.RefObject<THREE.Group>;
  textGroupRef: React.RefObject<THREE.Group>;
}) {
  return (
    <>
      <Stage
        intensity={1}
        environment="studio"
        shadows={{ type: "contact", opacity: 0.4, blur: 2 }}
        adjustCamera={1.5}
      >
        <group ref={sceneGroupRef}>
          <BaseModel
            url={modelUrl}
            scaleX={scaleX}
            scaleY={scaleY}
            scaleZ={scaleZ}
            bodyColor={bodyColor}
            groupRef={modelGroupRef}
          />
          <TextOverlay
            text={customText}
            textSize={textSize}
            textDepth={textDepth}
            textColor={textColor}
            modelUrl={modelUrl}
            textRef={textGroupRef}
          />
        </group>
      </Stage>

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
    </>
  );
}

// ─── Export Logic ────────────────────────────────────────────────────
function mergeGroupGeometries(group: THREE.Group): THREE.BufferGeometry | null {
  const geometries: THREE.BufferGeometry[] = [];

  group.traverse((child) => {
    if ((child as THREE.Mesh).isMesh) {
      const mesh = child as THREE.Mesh;
      const geom = mesh.geometry.clone();

      // Apply world transform to geometry
      mesh.updateWorldMatrix(true, false);
      geom.applyMatrix4(mesh.matrixWorld);

      // Remove groups for CSG compatibility
      geom.clearGroups();

      geometries.push(geom);
    }
  });

  if (geometries.length === 0) return null;
  if (geometries.length === 1) return geometries[0];

  // Merge all geometries using BufferGeometryUtils approach
  return mergeBufferGeometries(geometries);
}

function mergeBufferGeometries(geometries: THREE.BufferGeometry[]): THREE.BufferGeometry {
  // Simple merge — concatenate position/normal/index buffers
  const merged = new THREE.BufferGeometry();
  const positions: number[] = [];
  const normals: number[] = [];
  const indices: number[] = [];
  let indexOffset = 0;

  for (const geom of geometries) {
    const pos = geom.getAttribute("position");
    const norm = geom.getAttribute("normal");
    const idx = geom.getIndex();

    if (pos) {
      for (let i = 0; i < pos.count; i++) {
        positions.push(pos.getX(i), pos.getY(i), pos.getZ(i));
      }
    }

    if (norm) {
      for (let i = 0; i < norm.count; i++) {
        normals.push(norm.getX(i), norm.getY(i), norm.getZ(i));
      }
    }

    if (idx) {
      for (let i = 0; i < idx.count; i++) {
        indices.push(idx.array[i] + indexOffset);
      }
    } else if (pos) {
      for (let i = 0; i < pos.count; i++) {
        indices.push(i + indexOffset);
      }
    }

    if (pos) indexOffset += pos.count;
  }

  merged.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  if (normals.length > 0) {
    merged.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
  }
  if (indices.length > 0) {
    merged.setIndex(indices);
  }

  return merged;
}

async function exportSTL(
  modelGroup: THREE.Group,
  textGroup: THREE.Group,
  productName: string,
  setExporting: (v: boolean) => void
) {
  setExporting(true);

  try {
    // Small delay to let UI update
    await new Promise((r) => setTimeout(r, 50));

    const baseGeom = mergeGroupGeometries(modelGroup);
    const textGeom = mergeGroupGeometries(textGroup);

    let finalGeometry: THREE.BufferGeometry;

    if (baseGeom && textGeom) {
      // Use CSG Union to weld text and base
      try {
        const baseBrush = new Brush(baseGeom);
        baseBrush.updateMatrixWorld();

        const textBrush = new Brush(textGeom);
        textBrush.updateMatrixWorld();

        const evaluator = new Evaluator();
        const result = evaluator.evaluate(baseBrush, textBrush, ADDITION);
        finalGeometry = result.geometry;
      } catch (csgError) {
        console.warn("CSG Union failed, falling back to simple merge:", csgError);
        // Fallback: merge geometries without boolean
        finalGeometry = mergeBufferGeometries([baseGeom, textGeom]);
      }
    } else if (baseGeom) {
      finalGeometry = baseGeom;
    } else {
      throw new Error("No geometry to export");
    }

    // Create a mesh for STLExporter
    const exportMesh = new THREE.Mesh(finalGeometry);

    const exporter = new STLExporter();
    const stlData = exporter.parse(exportMesh, { binary: true });

    // Download
    const blob = new Blob([stlData], { type: "application/octet-stream" });
    const link = document.createElement("a");
    link.style.display = "none";
    document.body.appendChild(link);
    link.href = URL.createObjectURL(blob);
    link.download = `${productName.replace(/\s+/g, "_").toLowerCase()}.stl`;
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(link.href);
  } catch (error) {
    console.error("STL export failed:", error);
    alert("Export failed. Check console for details.");
  } finally {
    setExporting(false);
  }
}

// ─── Main Component ─────────────────────────────────────────────────
export interface BrelogViewerProps {
  modelUrl: string;
  productName: string;
  scaleX: number;
  scaleY: number;
  scaleZ: number;
  customText: string;
  textSize: number;
  textDepth: number;
  bodyColor: string;
  textColor: string;
}

export default function BrelogViewer({
  modelUrl,
  productName,
  scaleX,
  scaleY,
  scaleZ,
  customText,
  textSize,
  textDepth,
  bodyColor,
  textColor,
}: BrelogViewerProps) {
  const sceneGroupRef = useRef<THREE.Group>(null!);
  const modelGroupRef = useRef<THREE.Group>(null!);
  const textGroupRef = useRef<THREE.Group>(null!);
  const [exporting, setExporting] = useState(false);

  const handleExport = useCallback(() => {
    if (modelGroupRef.current && textGroupRef.current) {
      exportSTL(modelGroupRef.current, textGroupRef.current, productName, setExporting);
    }
  }, [productName]);

  return (
    <div className="w-full h-full min-h-[400px] relative rounded-2xl overflow-hidden">
      <Canvas
        camera={{ fov: 40, near: 0.001, far: 200 }}
        gl={{
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.0,
          preserveDrawingBuffer: true,
        }}
        dpr={[1, 2]}
        style={{
          background: "linear-gradient(180deg, #F0EBE3 0%, #E8E0D5 50%, #DDD5C8 100%)",
        }}
      >
        <Suspense fallback={<LoadingSpinner />}>
          <SceneContent
            modelUrl={modelUrl}
            scaleX={scaleX}
            scaleY={scaleY}
            scaleZ={scaleZ}
            customText={customText}
            textSize={textSize}
            textDepth={textDepth}
            bodyColor={bodyColor}
            textColor={textColor}
            sceneGroupRef={sceneGroupRef}
            modelGroupRef={modelGroupRef}
            textGroupRef={textGroupRef}
          />
        </Suspense>
      </Canvas>

      {/* Export STL button */}
      <div className="absolute top-4 right-4 z-10">
        <button
          onClick={handleExport}
          disabled={exporting}
          className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-accent text-accent-foreground font-medium text-sm shadow-lg shadow-accent/20 hover:bg-accent/90 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          {exporting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Exporting…
            </>
          ) : (
            <>
              <Download className="h-4 w-4" />
              Export STL
            </>
          )}
        </button>
        <p className="text-[9px] text-muted-foreground/50 font-mono mt-1 text-right">
          CSG Union · 3D Print Ready
        </p>
      </div>

      {/* Interaction hint */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 pointer-events-none">
        <p className="text-[11px] text-muted-foreground/60 font-mono tracking-wider uppercase">
          Drag to rotate · Scroll to zoom
        </p>
      </div>
    </div>
  );
}
