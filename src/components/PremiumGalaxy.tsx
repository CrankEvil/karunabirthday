import { Canvas } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import { useMemo } from "react";

export default function PremiumGalaxy() {
  const positions = useMemo(() => {
    const arr = new Float32Array(8000 * 3);

    for (let i = 0; i < 8000 * 3; i++) {
      arr[i] = (Math.random() - 0.5) * 120;
    }

    return arr;
  }, []);

  return (
    <div className="fixed inset-0 -z-10">
      <Canvas camera={{ position: [0, 0, 1] }}>
        <Points positions={positions}>
          <PointMaterial
            transparent
            size={0.15}
            sizeAttenuation
            depthWrite={false}
          />
        </Points>
      </Canvas>
    </div>
  );
}