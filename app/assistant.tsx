"use client";

import {
  AssistantRuntimeProvider,
  SimpleImageAttachmentAdapter,
  Suggestions,
  useAui,
} from "@assistant-ui/react";
import { useChatRuntime, AssistantChatTransport } from "@assistant-ui/ai-sdk";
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

export const Assistant = () => {
  const runtime = useChatRuntime({
    transport: new AssistantChatTransport({ api: "/api/chat" }),
    adapters: { attachments: new ImagesLegeres() },
  });

  // Les suggestions de l'écran d'accueil : modifie-les à ton goût.
  const aui = useAui({
    suggestions: Suggestions([
      { title: "Comprendre", label: "une API simplement", prompt: "Explique-moi simplement ce qu’est une API." },
      { title: "Préparer", label: "un entretien", prompt: "Aide-moi à préparer un entretien." },
      { title: "Trouver", label: "des idées de projets", prompt: "Donne-moi des idées de projets pour mon portfolio." },
    ]),
  });

  return (
    <AssistantRuntimeProvider aui={aui} runtime={runtime}>
      <div className="h-dvh">
        <Thread />
      </div>
    </AssistantRuntimeProvider>
  );
};
