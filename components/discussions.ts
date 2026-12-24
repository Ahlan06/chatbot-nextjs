import { createLocalStorageAdapter, createSimpleTitleAdapter } from "@assistant-ui/core/react";

// Les discussions restent dans le navigateur (localStorage) : aucune base de données.
// Elles disparaissent quand on efface les données du site.
let pleinSignale = false;

export const discussions = createLocalStorageAdapter({
  prefix: "chatbot:",
  titleGenerator: createSimpleTitleAdapter(),
  storage: {
    getItem: async (cle) => (typeof window === "undefined" ? null : window.localStorage.getItem(cle)),
    setItem: async (cle, valeur) => {
      try {
        window.localStorage.setItem(cle, valeur);
      } catch {
        // Environ 5 Mo disponibles : les images le remplissent vite.
        if (!pleinSignale) alert("Stockage du navigateur plein : supprime d’anciennes discussions.");
        pleinSignale = true;
      }
    },
    removeItem: async (cle) => {
      window.localStorage.removeItem(cle);
      pleinSignale = false;
    },
  },
});
