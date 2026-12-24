"use client";

import type { ComponentType } from "react";
import { useAui } from "@assistant-ui/react";
import { useDemarrageFini } from "@/components/demarrage";
import OrbitImages from "@/components/react-bits/OrbitImages";

// Composant écrit en JavaScript : sans cela, TypeScript déduit des types trop stricts.
const Orbite = OrbitImages as unknown as ComponentType<Record<string, unknown>>;

// Images d’exemple (photos au hasard) : remplace-les par les tiennes, par ex. "/photos/1.jpg" (dossier public/).
const IMAGES = [1, 2, 3, 4, 5, 6].map((n) => `https://picsum.photos/300/300?grayscale&random=${n}`);

// Les raccourcis de démarrage : modifie-les à ton goût.
const RACCOURCIS = [
  { titre: "Écrire", message: "Aide-moi à rédiger un texte. Demande-moi d’abord le sujet et le destinataire." },
  { titre: "Comprendre", message: "Je veux comprendre une notion. Demande-moi laquelle, puis explique-la simplement." },
  { titre: "Entretien", message: "Aide-moi à préparer un entretien. Pose-moi une première question." },
  { titre: "Idées de projets", message: "Donne-moi trois idées de projets pour mon portfolio." },
  { titre: "Images", message: "Je vais t’envoyer une image. Dis-moi ce que tu peux en faire." },
];

export function Accueil() {
  const aui = useAui();
  // L’orbite attend la fin de l’écran de démarrage pour que son animation soit visible.
  const pret = useDemarrageFini();
  const envoyer = (message: string) => {
    const composer = aui.composer();
    composer.setText(message);
    composer.send();
  };

  return (
    <div className="accueil">
      <h1>Qu’est-ce qu’on fait aujourd’hui ?</h1>
      <div className="orbite">
        {pret && (
          <Orbite
            images={IMAGES}
            shape="ellipse"
            radiusX={340}
            radiusY={80}
            rotation={-8}
            duration={30}
            itemSize={90}
            depth={0.6}
            showPath
            centerContent={<h2>Moments</h2>}
            radius={160}
            itemRadius={14}
            shadow={0.3}
            hoverScale={1.08}
            hoverSpeed={0.3}
            pathDash={0}
            direction="normal"
            easing="linear"
            fill
            alignToPath={false}
            draggable
            clickToFront
            paused={false}
            intro
          />
        )}
      </div>
      <div className="raccourcis">
        {RACCOURCIS.map(({ titre, message }) => (
          <button key={titre} type="button" onClick={() => envoyer(message)}>
            {titre}
          </button>
        ))}
      </div>
    </div>
  );
}
