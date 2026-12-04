// ============================================================
// BLOG — lista wpisów. Jedno źródło prawdy.
//
// Nowy wpis = jeden rekord poniżej + plik trasy `src/routes/blog.<slug>.tsx`
// + wpis w `pages` w `vite.config.ts` + wpis w `public/sitemap.xml`.
// Bez tych dwóch ostatnich linijek bezpośredni adres zwróci 404.
//
// Zasada treści: piszemy tylko o rzeczach, które naprawdę zrobiliśmy,
// i nie podajemy liczb ruchu ani pozycji, których nie możemy pokazać.
// ============================================================

export type Wpis = {
  slug: string;
  tytul: string;
  lead: string;
  data: string;
  dataISO: string;
};

export const WPISY: Wpis[] = [
  {
    slug: "ruch-z-google-bez-reklam",
    tytul: "Jak sklep internetowy zdobywa ruch z Google bez reklam",
    lead: "Na przykładzie poradnika zakupowego sklepu Wygodnia.pl: skąd biorą się pytania, dlaczego odpowiedź musi mieć liczby i kiedy osobna kategoria pomaga, a kiedy szkodzi.",
    data: "4 grudnia 2026",
    dataISO: "2026-12-04",
  },
];
