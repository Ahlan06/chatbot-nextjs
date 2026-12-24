import {
  streamText,
  convertToModelMessages,
  createUIMessageStreamResponse,
  toUIMessageStream,
  type UIMessage,
} from 'ai';

// Personnalité du bot : modifie ce texte !
const CONSIGNES =
  "Tu es un assistant chaleureux et clair. Tu réponds en français, de façon concise.";

const MODELE = process.env.CHAT_MODEL || 'anthropic/claude-haiku-5.5';

export async function POST(req: Request) {
  // Refuse les appels venant d'un autre site (ce n'est pas une authentification).
  const provenance = req.headers.get('sec-fetch-site');
  if (provenance && provenance !== 'same-origin' && provenance !== 'none') {
    return new Response('Origine non autorisée.', { status: 403 });
  }

  // Garde-fous : un chatbot public peut coûter cher si on en abuse.
  const corps = await req.text();
  if (corps.length > 4_000_000) {
    return new Response('Conversation trop longue : recharge la page.', { status: 413 });
  }

  let messages: UIMessage[];
  try {
    messages = JSON.parse(corps).messages;
    if (!Array.isArray(messages) || messages.length === 0) throw new Error();
  } catch {
    return new Response('Requête invalide.', { status: 400 });
  }

  // On ne garde que les messages de l'utilisateur et du bot (pas de "system" venu du navigateur).
  const historique = messages
    .filter((m) => m.role === 'user' || m.role === 'assistant')
    .slice(-10);

  const result = streamText({
    model: MODELE,
    instructions: CONSIGNES,
    messages: await convertToModelMessages(historique),
    maxOutputTokens: 800,
  });

  return createUIMessageStreamResponse({
    stream: toUIMessageStream({ stream: result.stream }),
  });
}
