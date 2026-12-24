// Monogramme AM (Ahlan MIRA). Le même tracé sert d’icône d’onglet : app/icon.svg.
export function Logo({ taille = 22 }: { taille?: number }) {
  return (
    <svg className="monogramme" viewBox="0 0 48 48" width={taille} height={taille} fill="currentColor" aria-hidden="true">
      <path d="M0 48C1 26 8 9 21 0V48H12V34C8.5 37 7 42 7 48Z" />
      <path d="M26 0C27 11 30 18 37 23C44 18 47 11 48 0V48H39V31L37 33L35 31V48H26Z" />
    </svg>
  );
}
