import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/scs/PageShell";
import { WPISY } from "@/lib/blog";

const WPIS = WPISY.find((w) => w.slug === "ruch-z-google-bez-reklam")!;

const TITLE =
  "Jak sklep internetowy zdobywa ruch z Google bez reklam | SCS Web";
const DESCRIPTION =
  "Pytania klientów, poradniki z wyliczeniami, kategorie pod konkretne zapytania i linkowanie wewnętrzne — proces na przykładzie sklepu Wygodnia.pl.";
const URL = "https://scsweb.pl/blog/ruch-z-google-bez-reklam/";

export const Route = createFileRoute("/blog/ruch-z-google-bez-reklam")({
  component: WpisRuchZGoogle,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "article" },
      { property: "og:locale", content: "pl_PL" },
      { property: "og:url", content: URL },
      { property: "article:published_time", content: WPIS.dataISO },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: WPIS.tytul,
          description: DESCRIPTION,
          datePublished: WPIS.dataISO,
          dateModified: WPIS.dataISO,
          inLanguage: "pl-PL",
          mainEntityOfPage: { "@type": "WebPage", "@id": URL },
          author: { "@type": "Person", name: "Kamil Pietraszko" },
          publisher: { "@type": "Organization", name: "SCS Web", url: "https://scsweb.pl/" },
        }),
      },
    ],
  }),
});

const LINK =
  "font-medium text-foreground underline underline-offset-4 transition-opacity hover:opacity-70";

function WpisRuchZGoogle() {
  return (
    <PageShell>
      <section className="border-b border-hairline">
        <div className="mx-auto max-w-[1200px] px-6 py-14 md:px-10 md:py-20">
          <p className="eyebrow mb-3">
            Blog · <time dateTime={WPIS.dataISO}>{WPIS.data}</time>
          </p>
          <h1 className="display max-w-4xl text-[clamp(2rem,5vw,3.4rem)] leading-[1.05] font-bold">
            Jak sklep internetowy zdobywa ruch z Google bez reklam
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Na przykładzie sklepu, który prowadzę razem z zespołem — Wygodnia.pl. To mój własny
            projekt, nie zlecenie klienta, więc mogę pokazać proces od środka zamiast opowiadać
            ogólniki.
          </p>
        </div>
      </section>

      <section className="border-b border-hairline">
        <div className="mx-auto max-w-[1200px] px-6 py-14 md:px-10 md:py-20">
          <div className="max-w-3xl space-y-10">
            <div>
              <h2 className="display text-[clamp(1.5rem,3.2vw,2.1rem)] font-bold">
                Nikt nie szuka Twojego sklepu
              </h2>
              <p className="mt-5 leading-relaxed text-muted-foreground">
                Nowy sklep ma jeden problem, którego nie rozwiąże ładny wygląd: nikt nie zna jego
                nazwy, więc nikt jej nie wpisuje w Google. Płatna reklama to obchodzi — płacisz
                i ruch jest. Przestajesz płacić i ruch znika tego samego dnia.
              </p>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Ludzie szukają za to czegoś innego: odpowiedzi. Nie „sklep z krzesłami", tylko
                „ile krzeseł zmieści się przy stole 160 cm" albo „jaka wysokość stołka do blatu".
                Tych zapytań jest znacznie więcej niż markowych i nikt o nie nie walczy budżetem,
                bo nie sprzedaje się na nich od pierwszego kliknięcia.
              </p>
            </div>

            <div>
              <h2 className="display text-[clamp(1.5rem,3.2vw,2.1rem)] font-bold">
                Krok 1. Zbierz pytania, które i tak padają
              </h2>
              <p className="mt-5 leading-relaxed text-muted-foreground">
                Nie z narzędzia do słów kluczowych, tylko z własnej skrzynki. Pytania, które
                klienci zadają przed zakupem, są gotową listą tematów — a jeśli ktoś pyta o to
                mailem, to znaczy, że setka innych wpisała to w wyszukiwarkę i nie zamówiła,
                bo nie znalazła odpowiedzi.
              </p>
            </div>

            <div>
              <h2 className="display text-[clamp(1.5rem,3.2vw,2.1rem)] font-bold">
                Krok 2. Odpowiedz liczbami, nie akapitem o jakości
              </h2>
              <p className="mt-5 leading-relaxed text-muted-foreground">
                Tekst, który zaczyna się od „wybór odpowiedniego krzesła to ważna decyzja", nie
                odpowiada na nic. Tekst, który podaje, ile centymetrów ma zostać między siedziskiem
                a blatem, odpowiada. W sklepie wygląda to tak:{" "}
                <a
                  href="https://wygodnia.pl/blogs/aktualnosci/wysokosc-krzesla-do-stolu"
                  target="_blank"
                  rel="noopener"
                  className={LINK}
                >
                  wysokość krzesła do stołu
                </a>{" "}
                jest rozpisana w dwóch liczbach i instrukcji, jak je zmierzyć metrówką w minutę.
              </p>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Druga rzecz, mniej oczywista: w każdym takim poradniku jest sekcja o tym, czego
                nie da się rozstrzygnąć zdalnie. Łatwiej udawać, że zna się odpowiedź na wszystko.
                Uczciwe „tego nie zmierzymy za Ciebie" robi dwie rzeczy naraz — buduje zaufanie
                i zmniejsza liczbę zwrotów. Są też pytania bez jednej dobrej odpowiedzi, jak{" "}
                <a
                  href="https://wygodnia.pl/blogs/aktualnosci/jaki-kolor-krzesel-do-jadalni"
                  target="_blank"
                  rel="noopener"
                  className={LINK}
                >
                  jaki kolor krzeseł do jadalni
                </a>{" "}
                — wtedy zamiast werdyktu daje się kryteria wyboru.
              </p>
            </div>

            <div>
              <h2 className="display text-[clamp(1.5rem,3.2vw,2.1rem)] font-bold">
                Krok 3. Kategorie pod konkretne zapytania — ale z własną treścią
              </h2>
              <p className="mt-5 leading-relaxed text-muted-foreground">
                Obok szerokiej kategorii warto mieć węższe, nazwane tak, jak ludzie pytają:
                krzesła welurowe, krzesła z podłokietnikami, stoły ceramiczne rozkładane. To
                działa pod jednym warunkiem — każda z nich ma własny tytuł, własny opis i własne
                pytania z odpowiedziami.
              </p>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Kilkanaście prawie identycznych podstron różniących się jednym słowem to tak zwane
                doorway pages i Google to karze. Granica jest prosta: nowa kategoria tylko wtedy,
                gdy masz dla niej nową treść. Jeśli nie masz, lepiej jej nie tworzyć.
              </p>
            </div>

            <div>
              <h2 className="display text-[clamp(1.5rem,3.2vw,2.1rem)] font-bold">
                Krok 4. Połącz jedno z drugim
              </h2>
              <p className="mt-5 leading-relaxed text-muted-foreground">
                Poradnik bez linku do produktów jest ciekawostką, a kategoria bez linku do
                poradnika zostawia człowieka z pytaniem, z którym przyszedł. Dlatego teksty
                i kategorie linkują się nawzajem: z artykułu o wymiarach wchodzi się do rzeczy,
                które te wymiary spełniają, a z kategorii — do tekstu, który tłumaczy wybór.
                Tak samo zbudowany jest poradnik o tym, jak wybrać{" "}
                <a
                  href="https://wygodnia.pl/blogs/aktualnosci/fotel-obrotowy-do-salonu-jak-wybrac"
                  target="_blank"
                  rel="noopener"
                  className={LINK}
                >
                  fotel obrotowy do salonu
                </a>
                . Cała tajemnica linkowania wewnętrznego polega na tym, żeby prowadzić człowieka
                tam, gdzie i tak chciał trafić.
              </p>
            </div>

            <div>
              <h2 className="display text-[clamp(1.5rem,3.2vw,2.1rem)] font-bold">
                Czego ta metoda nie robi
              </h2>
              <p className="mt-5 leading-relaxed text-muted-foreground">
                Nie daje ruchu od jutra. Google musi najpierw znaleźć te teksty, potem zdecydować,
                czy są lepsze od tego, co już pokazuje — a to trwa tygodnie, nie dni. Nie zastąpi
                też reklamy w sezonie, kiedy sprzedaż ma być teraz. I nie ma tu żadnej gwarancji
                pozycji; kto taką obiecuje, sprzedaje ściemę.
              </p>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Ma za to jedną przewagę, której reklama nie ma: tekst napisany raz pracuje dalej,
                kiedy przestajesz płacić. I odpowiada na pytanie klienta, zamiast krzyczeć do niego
                z banera.
              </p>
            </div>

            <div className="border-t border-hairline pt-8">
              <p className="leading-relaxed text-muted-foreground">
                Jak ten sklep jest zbudowany od strony technicznej — platforma, kategorie, dane
                strukturalne — opisałem osobno:{" "}
                <a href="/realizacje/wygodnia/" className={LINK}>
                  realizacja Wygodnia.pl
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-[1200px] px-6 py-14 md:px-10 md:py-20">
          <h2 className="display text-[clamp(1.6rem,3.5vw,2.4rem)] font-bold">
            Chcesz, żeby Twoja strona też odpowiadała na pytania klientów?
          </h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
            Tak samo układam treść na stronach usługowych. Projekt pokazuję, zanim zapłacisz
            choćby złotówkę.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="/#kontakt"
              className="inline-flex min-h-[52px] items-center justify-center bg-foreground px-7 text-base font-medium tracking-wide text-background transition-opacity hover:opacity-90"
            >
              Zamów darmowy projekt
            </a>
            <Link
              to="/kalkulator"
              className="inline-flex min-h-[52px] items-center justify-center border border-hairline-strong px-7 text-base font-medium tracking-wide transition-colors hover:border-foreground/45"
            >
              Policz cenę w kalkulatorze
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
