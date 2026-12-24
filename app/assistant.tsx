"use client";

import { useState } from "react";
import { AssistantRuntimeProvider, SimpleImageAttachmentAdapter } from "@assistant-ui/react";
import { useChatRuntime, AssistantChatTransport } from "@assistant-ui/ai-sdk";
import { PanelLeftIcon, SquarePenIcon } from "lucide-react";
import { HugeiconsIcon } from "@hugeicons/react";
import { GithubIcon } from "@hugeicons/core-free-icons";
import { Thread } from "@/components/assistant-ui/elements/thread.aui";

// Images uniquement, 1 Mo maximum chacune.
class ImagesLegeres extends SimpleImageAttachmentAdapter {
  async add(state: { file: File }) {
    if (state.file.size > 1_000_000) {
      alert("Image trop lourde (1 Mo maximum).");
      throw new Error("Image trop lourde");
    }
    return super.add(state);
  }
}

function Conversation({ modele }: { modele: string }) {
  const runtime = useChatRuntime({
    transport: new AssistantChatTransport({ api: "/api/chat" }),
    adapters: { attachments: new ImagesLegeres() },
  });
  return (
    <AssistantRuntimeProvider runtime={runtime}>
      <Thread />
      <p className="mention">
        Réponses générées par une IA ({modele}), à vérifier.
      </p>
    </AssistantRuntimeProvider>
  );
}

export function Assistant({ modele }: { modele: string }) {
  const [numero, setNumero] = useState(0);
  // null : ouverte sur grand écran, fermée sur mobile.
  const [ouverte, setOuverte] = useState<boolean | null>(null);

  const basculer = () =>
    setOuverte((o) => !(o ?? window.matchMedia("(min-width: 768px)").matches));
  const nouvelle = () => {
    setNumero((n) => n + 1);
    if (!window.matchMedia("(min-width: 768px)").matches) setOuverte(false);
  };

  return (
    <div className="appli" data-barre={ouverte === null ? "auto" : ouverte ? "ouverte" : "fermee"}>
      <aside className="barre">
        <div className="barre-tete">
          <span className="logo">Mes discussions</span>
          <button type="button" className="icone" onClick={basculer} aria-label="Fermer la barre latérale">
            <PanelLeftIcon size={18} />
          </button>
        </div>
        <button type="button" className="nouvelle" onClick={nouvelle}>
          <SquarePenIcon size={17} /> Nouvelle discussion
        </button>
      </aside>
      <main className="panneau">
        <header className="entete">
          <button type="button" className="icone ouvrir" onClick={basculer} aria-label="Ouvrir la barre latérale">
            <PanelLeftIcon size={18} />
          </button>
          <a href="https://github.com/Ahlan06/chatbot-nextjs" target="_blank" rel="noreferrer">
            Code source
          </a>
          <a className="icone" href="https://github.com/Ahlan06" target="_blank" rel="noreferrer" aria-label="Mon profil GitHub" title="Mon profil GitHub">
            <HugeiconsIcon icon={GithubIcon} size={20} strokeWidth={1.8} />
          </a>
        </header>
        <div className="fil">
          <Conversation key={numero} modele={modele} />
        </div>
      </main>
    </div>
  );
}
