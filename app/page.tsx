'use client';

import { useChat } from '@ai-sdk/react';
import { useRef, useState } from 'react';

export default function Chat() {
  const [texte, setTexte] = useState('');
  const [images, setImages] = useState<FileList>();
  const [avis, setAvis] = useState('');
  const champFichier = useRef<HTMLInputElement>(null);
  const { messages, sendMessage, status, error } = useChat();
  const occupe = status === 'submitted' || status === 'streaming';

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
      <h1>Mon chatbot</h1>
      <section aria-live="polite">
        {messages.length === 0 && <p className="vide">Dis bonjour ou partage une image.</p>}
        {messages.map((m) => (
          <div key={m.id} className={`bulle ${m.role}`}>
            {m.parts.map((p, i) => {
              if (p.type === 'text') return <span key={i}>{p.text}</span>;
              if (p.type === 'file' && p.mediaType.startsWith('image/'))
                return <img key={i} src={p.url} alt={p.filename ?? 'image partagée'} />;
              return null;
            })}
          </div>
        ))}
        {status === 'submitted' && <p className="vide">Le bot réfléchit…</p>}
        {error && <p className="erreur">Une erreur est survenue. Recharge la page et réessaie.</p>}
      </section>

      {avis && <p className="erreur">{avis}</p>}
      <form onSubmit={envoyer}>
        <input
          ref={champFichier}
          type="file"
          accept="image/png,image/jpeg,image/webp,image/gif"
          multiple
          aria-label="Ajouter une image"
          onChange={(e) => choisir(e.target.files)}
        />
        <div className="ligne">
          <input
            type="text"
            value={texte}
            maxLength={2000}
            placeholder="Écris ton message…"
            aria-label="Message"
            onChange={(e) => setTexte(e.target.value)}
          />
          <button disabled={occupe}>Envoyer</button>
        </div>
      </form>
    </main>
  );
}
