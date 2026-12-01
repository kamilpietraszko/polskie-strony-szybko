import { FACEBOOK_URL, INSTAGRAM_URL } from "@/lib/nav";

// Linki do profili społecznościowych SCS Web — jeden wiersz w stopce,
// ten sam komponent na stronie głównej i na podstronach.
//
// Ikony są wpisane wprost jako SVG, a nie brane z lucide-react, celowo:
// biblioteka traktuje ikony marek jako wycofywane i potrafią zniknąć
// przy aktualizacji, a wtedy build padłby na nieistniejącym imporcie.
//
// Adresy trzymamy w `src/lib/nav.ts` razem z linkiem do wizytówki Google,
// bo te same wartości idą do `sameAs` w danych strukturalnych.

const IKONA = "h-5 w-5 shrink-0";
const LINK =
  "inline-flex min-h-[44px] items-center gap-2 underline underline-offset-8 transition-colors hover:text-foreground";

function IkonaFacebook() {
  return (
    <svg
      className={IKONA}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function IkonaInstagram() {
  return (
    <svg
      className={IKONA}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

export function SocialLinks() {
  return (
    <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-1">
      <a href={FACEBOOK_URL} target="_blank" rel="noopener" className={LINK}>
        <IkonaFacebook />
        SCS Web na Facebooku
      </a>
      <a href={INSTAGRAM_URL} target="_blank" rel="noopener" className={LINK}>
        <IkonaInstagram />
        SCS Web na Instagramie
      </a>
    </div>
  );
}
