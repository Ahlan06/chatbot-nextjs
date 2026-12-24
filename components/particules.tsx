"use client";

import type { ComponentType } from "react";
import Particles from "@/components/react-bits/Particles";

// Composant écrit en JavaScript : sans cela, TypeScript déduit des types trop stricts.
const Nuage = Particles as unknown as ComponentType<Record<string, unknown>>;

// Particules en fond de l’écran d’accueil.
export function Particules() {
  return (
    <div className="particules">
      <Nuage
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
