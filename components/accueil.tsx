"use client";

import { useEffect, useState, type ComponentType } from "react";
import { useAui } from "@assistant-ui/react";
import MagicBento from "@/components/react-bits/MagicBento";

// Composant écrit en JavaScript : sans cela, TypeScript déduit des types trop stricts de ses cartes de démo.
const Grille = MagicBento as unknown as ComponentType<Record<string, unknown>>;
import { BriefcaseIcon, ImageIcon, LightbulbIcon, PenLineIcon, BookOpenIcon } from "lucide-react";

// Les cartes de démarrage : modifie-les à ton goût.
const CARTES = [
  { titre: "Écrire", description: "Un message, une lettre, un texte à peaufiner", largeur: 2, icone: PenLineIcon, message: "Aide-moi à rédiger un texte. Demande-moi d’abord le sujet et le destinataire." },
  { titre: "Comprendre", description: "Une notion expliquée simplement", largeur: 1, icone: BookOpenIcon, message: "Je veux comprendre une notion. Demande-moi laquelle, puis explique-la simplement." },
  { titre: "Entretien", description: "Entraîne-toi aux questions", largeur: 1, icone: BriefcaseIcon, message: "Aide-moi à préparer un entretien. Pose-moi une première question." },
  { titre: "Idées de projets", description: "Trois pistes pour ton portfolio", largeur: 2, icone: LightbulbIcon, message: "Donne-moi trois idées de projets pour mon portfolio." },
  { titre: "Images", description: "Envoie une image et pose ta question", largeur: 2, icone: ImageIcon, message: "Je vais t’envoyer une image. Dis-moi ce que tu peux en faire." },
];

export function Accueil() {
  const aui = useAui();
  const envoyer = (message: string) => {
    const composer = aui.composer();
    composer.setText(message);
    composer.send();
  };

  // La grille attend la fin de l’écran de démarrage pour que son animation soit visible.
  const [pret, setPret] = useState(false);
  useEffect(() => {
    const calme = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (calme || sessionStorage.getItem("demarrage")) return setPret(true);
    const afficher = () => setPret(true);
    window.addEventListener("demarrage-fini", afficher);
    return () => window.removeEventListener("demarrage-fini", afficher);
  }, []);

  const cartes = CARTES.map(({ titre, description, largeur, icone: Icone, message }) => ({
    title: titre,
    description,
    colSpan: largeur,
    visual: <Icone className="carte-icone" size={36} strokeWidth={1.4} />,
    onClick: () => envoyer(message),
  }));

  return (
    <div className="accueil">
      <h1>Qu’est-ce qu’on fait aujourd’hui ?</h1>
      {pret && (
        <Grille
          items={cartes}
          theme="light"
          glowColor="#1f5c45"
          columns={4}
          rowHeight={200}
          gap={12}
          radius={20}
          enableBorderGlow
          enableSpotlight
          spotlightRadius={300}
          clickEffect
          enableStars={false}
          particleCount={24}
          enableTilt={false}
          enableMagnetism={false}
          textAutoHide
          intro
        />
      )}
    </div>
  );
}
