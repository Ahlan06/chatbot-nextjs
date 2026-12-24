"use client";

import { useRef } from "react";
import { useAui, useAuiState } from "@assistant-ui/react";
import { Attachment01Icon } from "@hugeicons/core-free-icons";
import PromptBar from "@/components/react-bits/PromptBar";

// Seules les fonctions réellement branchées sont affichées.
const SOURCES = [
  { key: "files", name: "Image", description: "Depuis cet appareil (1 Mo max)", icon: Attachment01Icon, attach: true },
];
const COMMANDES = [
  { key: "resumer", name: "/résumer", description: "Résumer la conversation" },
  { key: "expliquer", name: "/expliquer", description: "Explication simple" },
  { key: "corriger", name: "/corriger", description: "Corriger un texte" },
];

export function ChatComposer() {
  const aui = useAui();
  const enCours = useAuiState((s) => s.thread.isRunning);
  const fichiers = useRef(new Map());

  // Ouvre le sélecteur et renvoie les noms affichés dans la barre.
  const choisir = () =>
    new Promise((resolve) => {
      const champ = document.createElement("input");
      champ.type = "file";
      champ.accept = "image/png,image/jpeg,image/webp,image/gif";
      champ.multiple = true;
      champ.onchange = () => {
        const noms = [];
        for (const f of champ.files) {
          if (f.size > 1_000_000) {
            alert(`${f.name} est trop lourde (1 Mo maximum).`);
            continue;
          }
          let nom = f.name;
          for (let i = 2; fichiers.current.has(nom); i++) nom = `${i} - ${f.name}`;
          fichiers.current.set(nom, f);
          noms.push(nom);
        }
        resolve(noms);
      };
      champ.click();
    });

  const envoyer = async (texte, { attachments }) => {
    const composer = aui.composer();
    for (const nom of attachments) await composer.addAttachment(fichiers.current.get(nom));
    fichiers.current.clear();
    composer.setText(texte);
    composer.send();
  };

  return (
    <PromptBar
      placeholder="Écris ton message"
      sources={SOURCES}
      commands={COMMANDES}
      models={[]}
      efforts={[]}
      busy={enCours}
      onSend={envoyer}
      onStop={() => aui.thread().cancelRun()}
      onAttach={choisir}
      background="#111113"
      color="#f2f2f0"
      menuBackground="#141416"
      sparkColor="#6fcf9f"
      width={736}
      radius={22}
    />
  );
}
