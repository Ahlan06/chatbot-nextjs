"use client";

import { useState, type MouseEvent } from "react";
import {
  AssistantRuntimeProvider,
  AuiIf,
  SimpleImageAttachmentAdapter,
  ThreadListItemPrimitive,
  ThreadListPrimitive,
  useRemoteThreadListRuntime,
} from "@assistant-ui/react";
import { useChatRuntime, AssistantChatTransport } from "@assistant-ui/ai-sdk";
import { PanelLeftIcon, SquarePenIcon, Trash2Icon } from "lucide-react";
import { HugeiconsIcon } from "@hugeicons/react";
import { GithubIcon } from "@hugeicons/core-free-icons";
import { Thread } from "@/components/assistant-ui/elements/thread.aui";
import { discussions } from "@/components/discussions";
import { Logo } from "@/components/logo";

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

// Une instance par discussion ouverte.
function useDiscussion() {
  return useChatRuntime({
    transport: new AssistantChatTransport({ api: "/api/chat" }),
    adapters: { attachments: new ImagesLegeres() },
  });
}

function Discussion() {
  const supprimer = (e: MouseEvent) => {
    if (!window.confirm("Supprimer cette discussion ?")) e.preventDefault();
  };
  return (
    <ThreadListItemPrimitive.Root className="discussion">
      <ThreadListItemPrimitive.Trigger className="titre">
        <ThreadListItemPrimitive.Title fallback="Discussion sans titre" />
      </ThreadListItemPrimitive.Trigger>
      <ThreadListItemPrimitive.Delete className="icone supprimer" onClick={supprimer} aria-label="Supprimer la discussion">
        <Trash2Icon size={15} />
      </ThreadListItemPrimitive.Delete>
    </ThreadListItemPrimitive.Root>
  );
}

export function Assistant({ modele }: { modele: string }) {
  const runtime = useRemoteThreadListRuntime({ runtimeHook: useDiscussion, adapter: discussions });
  // null : ouverte sur grand écran, fermée sur mobile.
  const [ouverte, setOuverte] = useState<boolean | null>(null);

  const basculer = () =>
    setOuverte((o) => !(o ?? window.matchMedia("(min-width: 768px)").matches));
  const fermerSurMobile = () => {
    if (!window.matchMedia("(min-width: 768px)").matches) setOuverte(false);
  };

  return (
    <AssistantRuntimeProvider runtime={runtime}>
    <div className="appli" data-barre={ouverte === null ? "auto" : ouverte ? "ouverte" : "fermee"}>
      <aside className="barre">
        <div className="barre-tete">
          <span className="logo">Mes discussions</span>
          <button type="button" className="icone" onClick={basculer} aria-label="Fermer la barre latérale">
            <PanelLeftIcon size={18} />
          </button>
        </div>
        <ThreadListPrimitive.New className="nouvelle" onClick={fermerSurMobile}>
          <SquarePenIcon size={17} /> Nouvelle discussion
        </ThreadListPrimitive.New>
        <div className="liste" onClick={(e) => { if ((e.target as HTMLElement).closest(".titre")) fermerSurMobile(); }}>
          <ThreadListPrimitive.Items>{() => <Discussion />}</ThreadListPrimitive.Items>
        </div>
        <AuiIf condition={(s) => !s.threads.isLoading && s.threads.threadIds.length === 0}>
          <p className="vide">Aucune discussion enregistrée.</p>
        </AuiIf>
        <p className="vide note">Enregistrées dans ce navigateur uniquement.</p>
      </aside>
      <main className="panneau">
        <header className="entete">
          <button type="button" className="icone ouvrir" onClick={basculer} aria-label="Ouvrir la barre latérale">
            <PanelLeftIcon size={18} />
          </button>
          <p className="auteur"><Logo /> Produit par Ahlan MIRA</p>
          <a href="https://github.com/Ahlan06/chatbot-nextjs" target="_blank" rel="noreferrer">
            Code source
          </a>
          <a className="icone" href="https://github.com/Ahlan06" target="_blank" rel="noreferrer" aria-label="Mon profil GitHub" title="Mon profil GitHub">
            <HugeiconsIcon icon={GithubIcon} size={20} strokeWidth={1.8} />
          </a>
        </header>
        <div className="fil">
          <Thread />
          <p className="mention">
            Réponses générées par une IA ({modele}), à vérifier.
          </p>
        </div>
      </main>
    </div>
    </AssistantRuntimeProvider>
  );
}
