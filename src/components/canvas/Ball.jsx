import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import {
  Decal,
  Float,
  OrbitControls,
  Preload,
  useTexture,
} from "@react-three/drei";
import { useReducedMotion } from "framer-motion";

import CanvasLoader from "../Loader";

const Ball = ({ imgUrl, reducedMotion }) => {
  const [decal] = useTexture([imgUrl]);

  return (
    <Float
      speed={reducedMotion ? 0 : 1.75}
      rotationIntensity={reducedMotion ? 0 : 1}
      floatIntensity={reducedMotion ? 0 : 2}
    >
      <ambientLight intensity={0.25} />
      <directionalLight position={[0, 0, 0.05]} />
      <mesh castShadow receiveShadow scale={2.75}>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial
          color='#fff8eb'
          polygonOffset
          polygonOffsetFactor={-5}
          flatShading
        />
        <Decal
          position={[0, 0, 1]}
          rotation={[2 * Math.PI, 0, 6.25]}
          scale={1}
          map={decal}
          flatShading
        />
      </mesh>
    </Float>
  );
};

const BallCanvas = ({ icon }) => {
  const reducedMotion = Boolean(useReducedMotion());

  return (
    <Canvas
      frameloop='demand'
      dpr={[1, 2]}
      gl={{ preserveDrawingBuffer: true }}
    >
      <Suspense fallback={<CanvasLoader />}>
        <OrbitControls enableZoom={false} />
        <Ball imgUrl={icon} reducedMotion={reducedMotion} />
      </Suspense>

      <Preload all />
    </Canvas>
  );
};

export default BallCanvas;
