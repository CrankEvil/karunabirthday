import { Canvas } from "@react-three/fiber";
import { Stars } from "@react-three/drei";

export default function GalaxyBackground() {
  return (
    <div className="fixed inset-0 -z-10">
      <Canvas>
        <Stars
          radius={120}
          depth={60}
          count={7000}
          factor={5}
          saturation={0}
          fade
          speed={1}
        />
      </Canvas>
    </div>
  );
}