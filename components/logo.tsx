// Monogramme AM (Ahlan MIRA). Le même tracé sert d’icône d’onglet : app/icon.svg.
export function Logo({ hauteur = 20 }: { hauteur?: number }) {
  return (
    <svg className="monogramme" viewBox="0 0 60 40" width={hauteur * 1.5} height={hauteur} fill="currentColor" aria-hidden="true">
      <path d="M0 40C12 34 19 20 20 0h8v40h-9V27C16 33 12 37 7 40Z" />
      <path d="M31 0c1 9 5 15 11 18 5-3 9-9 10-18h8v40h-9V20c-2 4-5 7-9 9-4-2-7-5-8-8v19h-3Z" />
    </svg>
  );
}
