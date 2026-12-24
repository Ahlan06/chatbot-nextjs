"use client";

import type { ComponentType } from "react";
import { useDemarrageFini } from "@/components/demarrage";
import SideRays from "@/components/react-bits/SideRays";

const Lumiere = SideRays as unknown as ComponentType<Record<string, unknown>>;

// Rayons de lumière derrière l’écran d’accueil.
export function Rayons() {
  if (!useDemarrageFini()) return null;
  return (
    <div className="rayons">
      <Lumiere
        rayColor1="#FFC46B"
        rayColor2="#96c8ff"
        origin="top-right"
        speed={2.5}
        intensity={2}
        spread={2}
        density={5}
        followMouse
        blend={0.6}
        sharpness={0.5}
        tilt={0}
        falloff={1.6}
        glow={1}
        saturation={1}
        dust={0}
        mouseInfluence={0.5}
        intro
        lightMode // fond clair : sans cela, les rayons paraissent gris
        opacity={1}
      />
    </div>
  );
}
