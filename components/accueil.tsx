"use client";

import { useAui } from "@assistant-ui/react";
import { BriefcaseIcon, ImageIcon, LightbulbIcon, PenLineIcon, BookOpenIcon } from "lucide-react";

// Les cartes de démarrage : modifie-les à ton goût.
const CARTES = [
  { titre: "Écrire", icone: PenLineIcon, message: "Aide-moi à rédiger un texte. Demande-moi d’abord le sujet et le destinataire." },
  { titre: "Comprendre", icone: BookOpenIcon, message: "Je veux comprendre une notion. Demande-moi laquelle, puis explique-la simplement." },
  { titre: "Entretien", icone: BriefcaseIcon, message: "Aide-moi à préparer un entretien. Pose-moi une première question." },
  { titre: "Idées de projets", icone: LightbulbIcon, message: "Donne-moi trois idées de projets pour mon portfolio." },
  { titre: "Images", icone: ImageIcon, message: "Je vais t’envoyer une image. Dis-moi ce que tu peux en faire." },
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
      <h1>Qu’est-ce qu’on fait aujourd’hui ?</h1>
      <div className="cartes">
        {CARTES.map(({ titre, icone: Icone, message }) => (
          <button key={titre} type="button" className="carte" onClick={() => envoyer(message)}>
            <span className="vignette">
              <span className="feuille"><Icone size={28} strokeWidth={1.5} /></span>
            </span>
            {titre}
          </button>
        ))}
      </div>
    </div>
  );
}
