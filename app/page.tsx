'use client';

import { useChat } from '@ai-sdk/react';
import { useEffect, useRef, useState } from 'react';

// Points de départ proposés sur l'écran d'accueil : modifie-les à ton goût.
const DEPARTS = [
  { titre: 'Comprendre une notion', texte: 'Explique-moi simplement ce qu’est une API.' },
  { titre: 'Relire un message', texte: 'Peux-tu corriger et améliorer ce message : ' },
  { titre: 'Parler d’une image', texte: 'Décris l’image que je viens d’ajouter.' },
];

export default function Chat() {
  const [texte, setTexte] = useState('');
  const [images, setImages] = useState<FileList>();
  const [avis, setAvis] = useState('');
  const champFichier = useRef<HTMLInputElement>(null);
  const { messages, sendMessage, status, error } = useChat();
  const occupe = status === 'submitted' || status === 'streaming';

  const champTexte = useRef<HTMLInputElement>(null);
  const fin = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messages.length) fin.current?.scrollIntoView({ block: 'end' });
  }, [messages]);

  function partir(debut: string) {
    setTexte(debut);
    champTexte.current?.focus();
  }

  function viderImages() {
    setImages(undefined);
    if (champFichier.current) champFichier.current.value = '';
  }

  function choisir(fichiers: FileList | null) {
    const total = Array.from(fichiers ?? []).reduce((n, f) => n + f.size, 0);
    if (total > 1_000_000) {
      setAvis('Images trop lourdes (1 Mo maximum).');
      viderImages();
    } else {
      setAvis('');
      setImages(fichiers ?? undefined);
    }
  }

  function envoyer(e: React.FormEvent) {
    e.preventDefault();
    if (occupe || (!texte.trim() && !images?.length)) return;
    sendMessage({ text: texte, files: images });
    setTexte('');
    viderImages();
  }

  return (
    <main>
      <header>
        <h1>Mon chatbot</h1>
      </header>

      <section aria-live="polite">
        {messages.length === 0 && (
          <div className="accueil">
            <h2>De quoi veux-tu parler ?</h2>
            <ul>
              {DEPARTS.map((d) => (
                <li key={d.titre}>
                  <button type="button" onClick={() => partir(d.texte)}>
                    <strong>{d.titre}</strong>
                    <span>{d.texte}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
        {messages.map((m) => (
          <div key={m.id} className={`message ${m.role}`}>
            {m.parts.map((p, i) => {
              if (p.type === 'text') return <span key={i}>{p.text}</span>;
              if (p.type === 'file' && p.mediaType.startsWith('image/'))
                return <img key={i} src={p.url} alt={p.filename ?? 'image partagée'} />;
              return null;
            })}
          </div>
        ))}
        {status === 'submitted' && <p className="attente">Le bot réfléchit…</p>}
        {error && <p className="erreur">La réponse n’est pas arrivée. Recharge la page et réessaie.</p>}
        <div ref={fin} />
      </section>

      <form onSubmit={envoyer}>
        {avis && <p className="erreur">{avis}</p>}
        {images?.length ? (
          <p className="jointes">
            {Array.from(images, (f) => f.name).join(', ')}
            <button type="button" onClick={viderImages}>Retirer</button>
          </p>
        ) : null}
        <div className="saisie">
          <label className="joindre">
            Image
            <input
              ref={champFichier}
              type="file"
              accept="image/png,image/jpeg,image/webp,image/gif"
              multiple
              onChange={(e) => choisir(e.target.files)}
            />
          </label>
          <input
            ref={champTexte}
            type="text"
            value={texte}
            maxLength={2000}
            placeholder="Écris ton message"
            aria-label="Message"
            onChange={(e) => setTexte(e.target.value)}
          />
          <button className="envoyer" disabled={occupe}>Envoyer</button>
        </div>
      </form>
    </main>
  );
}
