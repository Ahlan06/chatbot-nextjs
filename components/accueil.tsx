"use client";

import type { ComponentType } from "react";
import { useAui } from "@assistant-ui/react";
import WarmTooltip, { WarmTooltipGroup } from "@/components/react-bits/WarmTooltip";

// Composants React Bits écrits en JSX, sans types.
const Groupe = WarmTooltipGroup as unknown as ComponentType<Record<string, unknown>>;
const Bulle = WarmTooltip as unknown as ComponentType<Record<string, unknown>>;

// Les raccourcis de démarrage : modifie-les à ton goût.
const RACCOURCIS = [
  { titre: "Écrire", aide: "Rédiger un texte", message: "Aide-moi à rédiger un texte. Demande-moi d’abord le sujet et le destinataire." },
  { titre: "Comprendre", aide: "Expliquer une notion", message: "Je veux comprendre une notion. Demande-moi laquelle, puis explique-la simplement." },
  { titre: "Entretien", aide: "S’entraîner à répondre", message: "Aide-moi à préparer un entretien. Pose-moi une première question." },
  { titre: "Idées de projets", aide: "Trois pistes pour ton portfolio", message: "Donne-moi trois idées de projets pour mon portfolio." },
  { titre: "Images", aide: "Parler d’une image", message: "Je vais t’envoyer une image. Dis-moi ce que tu peux en faire." },
];

export function Raccourcis() {
  const aui = useAui();
  const envoyer = (message: string) => {
    const composer = aui.composer();
    composer.setText(message);
    composer.send();
  };

  return (
    <Groupe delay={400} warmWindow={300} travel={320} lean={8}>
      <div className="raccourcis">
        {RACCOURCIS.map(({ titre, aide, message }) => (
          <Bulle key={titre} content={aide} side="top" surfaceColor="#252528" inkColor="#fafafa" size="md" radius={10} gap={8} arrow popDuration={160} popScale={0.94} popBlur={4} showFuse={false}>
            <button type="button" onClick={() => envoyer(message)}>
              {titre}
            </button>
          </Bulle>
        ))}
      </div>
    </Groupe>
  );
}
