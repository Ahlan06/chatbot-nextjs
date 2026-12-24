"use client";

import { useState, type ComponentType } from "react";
import { useAuiState } from "@assistant-ui/react";
import LatticeLoader from "@/components/react-bits/LatticeLoader";

// Composant écrit en JavaScript : sans cela, TypeScript déduit des types trop stricts.
const Chargeur = LatticeLoader as unknown as ComponentType<Record<string, unknown>>;

// Indicateur d’attente de la réponse, avec chronomètre. Il est placé au niveau de la discussion
// (et non dans le message) : le message provisoire est remplacé en route, ce qui remettrait le temps à zéro.
export function Chargement() {
  const enCours = useAuiState((s) => s.thread.isRunning);
  const fin = useAuiState((s) => {
    const etat = s.thread.messages.at(-1)?.status;
    return etat?.type === "incomplete" ? etat.reason : "complete";
  });
  // Rien à afficher tant qu’aucune attente n’a eu lieu.
  const [vu, setVu] = useState(enCours);
  if (enCours && !vu) setVu(true);
  if (!vu || (!enCours && fin === "cancelled")) return null;

  return (
    <Chargeur
      className="ms-2 flex w-fit"
      status={enCours ? "working" : fin === "error" ? "error" : "done"}
      label="Réflexion"
      doneLabel="Terminé en"
      errorLabel="Échec après"
      pattern="orbit"
      grid={3}
      shape="round"
      doneColor="#22c55e"
      errorColor="#ef4444"
      cellSize={6}
      gap={2}
      fontSize={14}
      step={90}
      idleOpacity={0.15}
      glow={false}
      glowColor=""
      showTimer
      color="#f5f5f5"
    />
  );
}
