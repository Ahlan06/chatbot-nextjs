import { Assistant } from "./assistant";
import { Demarrage } from "@/components/demarrage";

export default function Home() {
  // Nom du modèle affiché sous la barre de saisie (lu au moment du déploiement).
  const modele = process.env.OPENAI_API_KEY
    ? process.env.OPENAI_MODEL || "gpt-6-luna"
    : process.env.CHAT_MODEL || "anthropic/claude-haiku-5.5";
  return (
    <>
      <Demarrage />
      <Assistant modele={modele.split("/").pop()!} />
    </>
  );
}
