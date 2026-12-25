# AM Chatbot

A web chatbot with streamed answers, image sharing and saved conversations. Built with Next.js and deployed on Vercel.

**[Live demo](https://chatbot-nextjs-mu.vercel.app/)** (the interface is in French)

![Home screen of the chatbot on desktop](docs/screenshot-desktop.png)

## Why this project

This is a portfolio project by [Ahlan MIRA](https://github.com/Ahlan06). The goal is to build and run a complete AI application, not just call a model from a script:

- **Streaming:** show the answer while the model is still writing it.
- **Secrets:** keep the API key on the server, never in the browser or in the repository.
- **Cost and abuse:** limit what a public chatbot can send to a paid model.
- **Deployment:** ship every push to `main` automatically with Vercel.

## Features

- Answers streamed in real time, with Markdown formatting
- Image attachments
- Conversations saved in the browser: reopen or delete them from the sidebar
- 3D logo inside a particle planet on the home screen (three.js), with a static version for reduced motion
- Prompt shortcuts on the home screen
- Readable error messages, with full details kept in the server logs
- Responsive layout

<img src="docs/screenshot-mobile.png" alt="Home screen of the chatbot on a phone" width="280">

## How it works

```mermaid
flowchart LR
  B[Browser<br>React interface] -->|messages| A["/api/chat<br>checks and limits"]
  A -->|last 10 messages| M[Language model]
  M -->|streamed answer| A
  A -->|streamed answer| B
  B <-->|save and reload| L[(localStorage)]
```

The API route ([`app/api/chat/route.ts`](app/api/chat/route.ts)) protects the model before calling it:

| Check | Result |
|---|---|
| Request coming from another website | `403` |
| Request body over 4 million characters | `413` |
| Invalid or empty request | `400` |
| Long conversation | only the last 10 messages are sent |
| Long answer | capped at 800 output tokens |

There is no database: conversations stay in the visitor's browser and disappear when the site data is cleared.

## Tech stack

| Area | Tools |
|---|---|
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| AI | Vercel AI SDK, Vercel AI Gateway or OpenAI |
| Interface | assistant-ui, React Bits, Tailwind CSS 4, Motion, three.js |
| Hosting | Vercel |

## Run it locally

You need Node.js 22 or later and an API key from Vercel AI Gateway or OpenAI.

```bash
git clone https://github.com/Ahlan06/chatbot-nextjs.git
cd chatbot-nextjs
npm install
cp .env.example .env.local   # then add your key to .env.local
npm run dev
```

Open http://localhost:3000.

### Environment variables

| Variable | Purpose |
|---|---|
| `AI_GATEWAY_API_KEY` | Key for Vercel AI Gateway |
| `CHAT_MODEL` | Model used through AI Gateway, for example `recursive/flint-v1.1` |
| `OPENAI_API_KEY` | OpenAI key. When set, OpenAI is used instead of AI Gateway |
| `OPENAI_MODEL` | Model used with the OpenAI key |

Set one of the two keys. Never commit `.env.local`.

To change the bot's personality, edit `CONSIGNES` in `app/api/chat/route.ts`.

## Deploy on Vercel

1. Import the repository in Vercel.
2. Add the environment variables above.
3. Deploy. Each push to `main` then triggers a new deployment.

Set a spending limit with your model provider before sharing the link.

## Roadmap

- [ ] Rate limiting per visitor
- [ ] Automated tests for the API route
- [ ] Continuous integration with GitHub Actions
- [ ] Health check endpoint
- [ ] Answers about my background and projects

## Credits

- Chat interface based on [assistant-ui](https://github.com/assistant-ui/assistant-ui) (MIT, see [license](components/assistant-ui/LICENSE))
- Message bar, background and animations from [React Bits](https://reactbits.dev) (MIT + Commons Clause, see [license](components/react-bits/LICENSE.md))
