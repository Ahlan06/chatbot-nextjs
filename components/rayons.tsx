"use client";

import type { ComponentType } from "react";
import { useDemarrageFini } from "@/components/demarrage";
import Particles from "@/components/react-bits/Particles";

const Particules = Particles as unknown as ComponentType<Record<string, unknown>>;

// Particules derrière l’écran d’accueil.
export function Rayons() {
  if (!useDemarrageFini()) return null;
  return (
    <div className="rayons">
      <Particules
        particleColors={["#ffffff", "#ffffff", "#ffffff"]}
        particleCount={200}
        particleSpread={10}
        speed={0.1}
        particleBaseSize={100}
        glow={0.5}
        twinkle={0.3}
        moveParticlesOnHover
        hoverEffect="parallax"
        sizeRandomness={1}
        shape="circle"
        depthOfField={0}
        connections={false}
        connectionDistance={110}
        particleHoverFactor={1}
        hoverRadius={140}
        drift="none"
        driftSpeed={1}
        alphaParticles={false}
        disableRotation={false}
        cameraDistance={20}
        variation={0}
        opacity={1}
        clickBurst
        intro
        lightMode={false}
      />
    </div>
  );
}
