import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/scs/PageShell";

const TITLE = "Sklep internetowy Wygodnia.pl — Shopify, poradnik zakupowy, SEO | SCS Web";
const DESCRIPTION =
  "Jak zbudowany jest sklep Wygodnia.pl: Shopify, poradniki z wyliczeniami wymiarów, podkolekcje pod to, czego ludzie szukają, i dane strukturalne.";
const URL = "https://scsweb.pl/realizacje/wygodnia/";

export const Route = createFileRoute("/realizacje/wygodnia")({
  component: WygodniaPage,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "article" },
      { property: "og:locale", content: "pl_PL" },
      { property: "og:url", content: URL },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: URL }],
  }),
});

const LINK =
  "font-medium text-foreground underline underline-offset-4 transition-opacity hover:opacity-70";

function WygodniaPage() {
  return (
    <PageShell>
      <section className="border-b border-hairline">
        <div className="mx-auto max-w-[1200px] px-6 py-14 md:px-10 md:py-20">
          <p className="eyebrow mb-3">Realizacja · projekt własny</p>
          <h1 className="display text-[clamp(2rem,5vw,3.4rem)] leading-[1.05] font-bold">
            Sklep internetowy Wygodnia.pl — Shopify, poradnik zakupowy, SEO
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Piszę to jasno na wstępie: obie strony są moje.{" "}
            <a href="https://wygodnia.pl" target="_blank" rel="noopener" className={LINK}>
              Wygodnia.pl
            </a>{" "}
            to sklep, który prowadzę razem z zespołem, a SCS Web to moja osobna działalność. Nie jest
            to zlecenie od klienta i nie udaję, że nim jest — pokazuję ten sklep, bo to jedyny
            projekt e-commerce, w którym widzę wszystko od środka i mogę o nim opowiedzieć
            bez owijania w bawełnę.
          </p>
          <div className="mt-8">
            <a
              href="/#realizacje"
              className="inline-flex min-h-[52px] items-center justify-center border border-hairline-strong px-7 text-base font-medium tracking-wide transition-colors hover:border-foreground/45"
            >
              Wróć do realizacji
            </a>
          </div>
        </div>
      </section>

      <section className="border-b border-hairline">
        <div className="mx-auto max-w-[1200px] px-6 py-14 md:px-10 md:py-20">
          <div className="border border-hairline bg-[#0d0d0d]">
            <div className="flex h-6 items-center gap-1.5 border-b border-hairline px-2.5">
              <span className="h-1.5 w-1.5 border border-foreground/35" />
              <span className="h-1.5 w-1.5 border border-foreground/25" />
              <span className="h-1.5 w-1.5 border border-foreground/25" />
              <span className="ml-3 text-[10px] text-muted-foreground">wygodnia.pl</span>
            </div>
            <img
              src="/realizacje/wygodnia.jpg"
              alt="Strona główna sklepu wygodnia.pl — fotele i krzesła w salonie"
              width={1200}
              height={532}
              decoding="async"
              className="block w-full"
            />
          </div>
        </div>
      </section>

      <section className="border-b border-hairline">
        <div className="mx-auto max-w-[1200px] px-6 py-14 md:px-10 md:py-20">
          <div className="max-w-3xl">
            <p className="eyebrow mb-3">Co to za sklep</p>
            <h2 className="display text-[clamp(1.6rem,3.5vw,2.4rem)] font-bold">
              Shopify, meble i rzeczy do porządku w domu
            </h2>
            <p className="mt-6 leading-relaxed text-muted-foreground">
              Sklep stoi na Shopify. Na 4 grudnia 2026 ma w sprzedaży 96 kart produktów i 24 kategorie — od mebli po
              przechowywanie, pranie i pokój dziecka. Największa część asortymentu to meble do
              jadalni i salonu, więc to tam poszło najwięcej pracy: osobne kategorie na{" "}
              <a
                href="https://wygodnia.pl/collections/krzesla"
                target="_blank"
                rel="noopener"
                className={LINK}
              >
                krzesła do jadalni
              </a>
              , fotele, hokery, stoły i stoliki kawowe.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Shopify wziąłem świadomie zamiast budowania sklepu od zera. Przy kilkudziesięciu
              produktach i jednym człowieku obsługującym zamówienia liczy się to, żeby płatności,
              koszyk i wysyłka po prostu działały, a nie żeby były autorskie.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-hairline">
        <div className="mx-auto max-w-[1200px] px-6 py-14 md:px-10 md:py-20">
          <div className="max-w-3xl">
            <p className="eyebrow mb-3">Treść</p>
            <h2 className="display text-[clamp(1.6rem,3.5vw,2.4rem)] font-bold">
              Poradnik zakupowy zamiast opisów o niczym
            </h2>
            <p className="mt-6 leading-relaxed text-muted-foreground">
              Na blogu sklepu jest 22 artykuły i żaden z nich nie jest tekstem „o firmie".
              Każdy odpowiada na jedno pytanie, które klient i tak sobie zadaje przed zakupem,
              i odpowiada liczbami. Ile centymetrów musi zostać między siedziskiem a blatem.{" "}
              <a
                href="https://wygodnia.pl/blogs/aktualnosci/ile-krzesel-przy-stole"
                target="_blank"
                rel="noopener"
                className={LINK}
              >
                Ile krzeseł zmieści się przy stole
              </a>{" "}
              o danej długości. Jaką wysokość ma mieć stołek przy wyspie —{" "}
              <a
                href="https://wygodnia.pl/blogs/aktualnosci/jaki-hoker-do-blatu-90-cm"
                target="_blank"
                rel="noopener"
                className={LINK}
              >
                poradnik: jaki hoker do blatu 90 cm
              </a>{" "}
              ma to rozpisane w tabeli.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Najważniejsza rzecz w tych tekstach jest taka, której nie widać na pierwszy rzut oka:
              każdy z nich ma sekcję o tym, czego nie da się policzyć zdalnie — „Czego nie wiemy",
              „Czego nie zmierzymy za Ciebie". Łatwiej napisać poradnik, który udaje, że zna
              odpowiedź na wszystko. Trudniej przyznać, gdzie klient musi wyjąć metrówkę. Ta druga
              wersja buduje zaufanie, a przy okazji nie generuje zwrotów.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-hairline">
        <div className="mx-auto max-w-[1200px] px-6 py-14 md:px-10 md:py-20">
          <div className="max-w-3xl">
            <p className="eyebrow mb-3">Struktura</p>
            <h2 className="display text-[clamp(1.6rem,3.5vw,2.4rem)] font-bold">
              Kategorie pod to, czego ludzie szukają
            </h2>
            <p className="mt-6 leading-relaxed text-muted-foreground">
              Obok szerokich kategorii stoją węższe, zbudowane pod konkretne zapytania:{" "}
              <a
                href="https://wygodnia.pl/collections/stoly-ceramiczne-rozkladane"
                target="_blank"
                rel="noopener"
                className={LINK}
              >
                stoły ceramiczne rozkładane
              </a>
              , krzesła welurowe do jadalni, krzesła z podłokietnikami, krzesła z ekoskóry,
              krzesła ze złotymi nogami. Każda taka kategoria ma własny tytuł, własny nagłówek
              i własną sekcję pytań i odpowiedzi — nie jest to ten sam szablon z podmienionym
              słowem, bo prawie identyczne podstrony Google traktuje jako zapychacze i potrafi
              za nie ukarać.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Poradniki i kategorie są ze sobą połączone w obie strony: z artykułu o wymiarach
              wchodzi się do kart produktów, które te wymiary spełniają, a z kategorii — do tekstu,
              który tłumaczy, jak wybrać. To jest cała tajemnica linkowania wewnętrznego: prowadzi
              człowieka tam, gdzie i tak chciał trafić.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Pod spodem sklep wystawia dane strukturalne. Na całym serwisie są znaczniki
              organizacji i sklepu internetowego, a każdy poradnik dodatkowo opisany jest jako
              artykuł z autorem i datą. Dzięki temu wyszukiwarka nie musi zgadywać, czym jest
              dana podstrona.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-hairline">
        <div className="mx-auto max-w-[1200px] px-6 py-14 md:px-10 md:py-20">
          <div className="max-w-3xl">
            <p className="eyebrow mb-3">Uczciwie</p>
            <h2 className="display text-[clamp(1.6rem,3.5vw,2.4rem)] font-bold">
              Czego na tej stronie nie znajdziesz
            </h2>
            <p className="mt-6 leading-relaxed text-muted-foreground">
              Nie podaję liczb ruchu, sprzedaży ani pozycji w Google. Sklep jest młody, a każda
              taka liczba wyrwana z kontekstu brzmi lepiej, niż znaczy. Nie obiecuję też, że ten
              sam zestaw ruchów zadziała w każdej branży. Opisuję tu sposób pracy, nie receptę
              na wynik — i tak samo rozmawiam o stronach z klientami.
            </p>
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-[1200px] px-6 py-14 md:px-10 md:py-20">
          <h2 className="display text-[clamp(1.6rem,3.5vw,2.4rem)] font-bold">
            Potrzebujesz strony, która sama przyprowadza klientów?
          </h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
            Tak samo układam treść na stronach usługowych: pytania, które klient zadaje przed
            decyzją, i odpowiedzi konkretniejsze niż u konkurencji. Projekt pokazuję, zanim
            zapłacisz choćby złotówkę.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="/#kontakt"
              className="inline-flex min-h-[52px] items-center justify-center bg-foreground px-7 text-base font-medium tracking-wide text-background transition-opacity hover:opacity-90"
            >
              Zamów darmowy projekt
            </a>
            <a
              href="/kalkulator/"
              className="inline-flex min-h-[52px] items-center justify-center border border-hairline-strong px-7 text-base font-medium tracking-wide transition-colors hover:border-foreground/45"
            >
              Policz cenę w kalkulatorze
            </a>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
