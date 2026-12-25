"use client";

import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/logo";

// Logo 3D de l’accueil. three.js n’est chargé qu’ici, après l’affichage de la page.
export function Embleme() {
  const hote = useRef<HTMLDivElement>(null);
  const [sansWebGL, setSansWebGL] = useState(false);

  useEffect(() => {
    let actif = true;
    let nettoyer = () => {};
    import("@/components/embleme-scene")
      .then(({ lancerScene }) => {
        if (actif && hote.current) nettoyer = lancerScene(hote.current);
      })
      .catch(() => actif && setSansWebGL(true));
    return () => {
      actif = false;
      nettoyer();
    };
  }, []);

  return (
    <div className="embleme" role="img" aria-label="Logo AM">
      <div ref={hote} className="toile" />
      {sansWebGL && <Logo hauteur={72} />}
    </div>
  );
}
