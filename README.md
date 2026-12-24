# Mon chatbot

Chatbot web (Next.js, AI SDK, Vercel AI Gateway) avec réponses en direct et partage d'images.

## Lancer sur ton ordinateur (Node.js 22 ou plus)
1. `npm install`
2. Copie `.env.example` en `.env.local` et mets ta clé AI Gateway.
3. `npm run dev`, puis ouvre http://localhost:3000

## Mettre en ligne
1. Envoie ce dossier sur un dépôt GitHub (jamais `.env.local`).
2. Sur vercel.com : Add New > Project, choisis le dépôt.
3. Ajoute la variable `AI_GATEWAY_API_KEY`, puis Deploy.
4. Fixe un budget dans AI Gateway avant de partager le lien.

## Personnaliser
Dans `app/api/chat/route.ts` : `CONSIGNES` (personnalité) et `CHAT_MODEL` (modèle).

## Interface
Basée sur le template `minimal` de [assistant-ui](https://github.com/assistant-ui/assistant-ui) (licence MIT, voir `components/assistant-ui/LICENSE`).
La barre de saisie vient de [React Bits](https://reactbits.dev) (voir `components/react-bits/LICENSE.md`).
