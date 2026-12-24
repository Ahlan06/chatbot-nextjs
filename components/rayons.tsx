"use client";

import type { ComponentType } from "react";
import { useDemarrageFini } from "@/components/demarrage";
import LightRays from "@/components/react-bits/LightRays";
import Particles from "@/components/react-bits/Particles";

const Lumiere = LightRays as unknown as ComponentType<Record<string, unknown>>;
const Particules = Particles as unknown as ComponentType<Record<string, unknown>>;

// Rayons de lumière et particules derrière l’écran d’accueil.
export function Rayons() {
  if (!useDemarrageFini()) return null;
  return (
    <div className="rayons">
      <Lumiere
        raysOrigin="top-center"
        raysColor="#ffffff"
        raysSpeed={1}
        lightSpread={0.5}
        rayLength={3}
        glow={0.6}
        haze={0.25}
        followMouse
        mouseInfluence={0.1}
        rayDensity={1}
        tilt={0}
        raySharpness={0.35}
        atmosphere={1}
        intensity={1}
        fadeDistance={1}
        saturation={1}
        noiseAmount={0}
        distortion={0}
        pulsating={false}
        cursorShadow
        clickPulse
        intro
        lightMode={false}
      />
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
