import {
  streamText,
  convertToModelMessages,
  createUIMessageStreamResponse,
  toUIMessageStream,
  type UIMessage,
} from 'ai';
import { openai } from '@ai-sdk/openai';

// Personnalité du bot : modifie ce texte !
const CONSIGNES =
  "Tu es un assistant chaleureux et clair. Tu réponds en français, de façon concise.";

// Avec OPENAI_API_KEY : appel direct à OpenAI. Sinon : Vercel AI Gateway.
const DIRECT = Boolean(process.env.OPENAI_API_KEY);
const MODELE = DIRECT
  ? process.env.OPENAI_MODEL || 'gpt-6-luna'
  : process.env.CHAT_MODEL || 'anthropic/claude-haiku-5.5';

// Détail complet dans les logs Vercel ; au visiteur, seulement un code et une piste.
function expliquer(erreur: unknown) {
  console.error('Erreur du modèle', MODELE, erreur);
  type Detail = { statusCode?: number; type?: string; name?: string; message?: string; lastError?: unknown };
  const e = ((erreur as Detail)?.lastError ?? erreur) as Detail; // après plusieurs essais, la cause est dans lastError
  const code = [e?.statusCode, e?.type ?? e?.name].filter(Boolean).join(' ') || 'inconnue';
  let piste = 'Regarde les logs Vercel.';
  if (/credit card|customer_verification/i.test(`${e?.type} ${e?.message}`))
    piste = 'AI Gateway demande une carte bancaire sur le compte Vercel.';
  else if (e?.statusCode === 401) piste = 'Clé API absente ou invalide.';
  else if (e?.statusCode === 402) piste = 'Crédits insuffisants.';
  else if (e?.statusCode === 403) piste = 'Accès refusé à ce modèle ou à ce compte.';
  else if (e?.statusCode === 404) piste = 'Modèle introuvable : vérifie OPENAI_MODEL ou CHAT_MODEL.';
  else if (e?.statusCode === 429) piste = 'Limite ou crédit OpenAI épuisé : vérifie la facturation.';
  return `Erreur ${code}. ${piste}`;
}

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
    model: DIRECT ? openai(MODELE) : MODELE,
    instructions: CONSIGNES,
    messages: await convertToModelMessages(historique),
    maxOutputTokens: 800,
  });

  return createUIMessageStreamResponse({
    stream: toUIMessageStream({ stream: result.stream, onError: expliquer }),
  });
}
