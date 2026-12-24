"use client";

import { useAui } from "@assistant-ui/react";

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
  const envoyer = (message: string) => {
    const composer = aui.composer();
    composer.setText(message);
    composer.send();
  };

  return (
    <div className="accueil">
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
