"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

// Messages de démarrage : modifie-les à ton goût.
const MESSAGES = [
  { titre: "Salut !", texte: "Bienvenue sur mon chatbot." },
  { titre: "Au programme", texte: "Écrire, comprendre, trouver des idées." },
  { titre: "C’est parti", texte: "La page arrive." },
];
const INTERVALLE = 700;

// Vrai quand l’écran de démarrage est passé : les animations de l’accueil peuvent commencer.
export function useDemarrageFini() {
  const [fini, setFini] = useState(false);
  useEffect(() => {
    const calme = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (calme || sessionStorage.getItem("demarrage")) return setFini(true);
    const terminer = () => setFini(true);
    window.addEventListener("demarrage-fini", terminer);
    return () => window.removeEventListener("demarrage-fini", terminer);
  }, []);
  return fini;
}

// Écran d'accueil animé : les notifications s'empilent, puis la page apparaît.
export function Demarrage() {
  const [visible, setVisible] = useState(true);
  const [nombre, setNombre] = useState(0);
  const calme = useReducedMotion();

  useEffect(() => {
    // Une seule fois par onglet, et jamais si les animations sont réduites.
    if (calme || sessionStorage.getItem("demarrage")) {
      setVisible(false);
      return;
    }
    const etapes = MESSAGES.map((_, i) => setTimeout(() => setNombre(i + 1), 200 + i * INTERVALLE));
    const fin = setTimeout(passer, 200 + MESSAGES.length * INTERVALLE + 600);
    return () => [...etapes, fin].forEach(clearTimeout);
  }, [calme]);

  function passer() {
    sessionStorage.setItem("demarrage", "vu");
    window.dispatchEvent(new Event("demarrage-fini"));
    setVisible(false);
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div className="demarrage" exit={{ opacity: 0 }} transition={{ duration: 0.4 }} onClick={passer}>
          <div className="pile" aria-live="polite">
            {MESSAGES.slice(0, nombre).map((m, i) => {
              const rang = nombre - 1 - i; // 0 = la plus récente, devant
              return (
                <motion.div
                  key={m.titre}
                  className="toast"
                  style={{ zIndex: i }}
                  initial={{ opacity: 0, y: 60 }}
                  animate={{ opacity: 1, y: -rang * 16, scale: 1 - rang * 0.06 }}
                  transition={{ type: "spring", stiffness: 320, damping: 28 }}
                >
                  <strong style={{ visibility: rang ? "hidden" : "visible" }}>{m.titre}</strong>
                  <span style={{ visibility: rang ? "hidden" : "visible" }}>{m.texte}</span>
                </motion.div>
              );
            })}
          </div>
          <button type="button" className="passer" onClick={passer}>Passer</button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
