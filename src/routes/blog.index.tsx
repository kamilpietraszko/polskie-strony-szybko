import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/scs/PageShell";
import { WPISY } from "@/lib/blog";

const TITLE = "Blog SCS Web — jak strony i sklepy zdobywają ruch z Google";
const DESCRIPTION =
  "Krótkie teksty o tym, co realnie działa na stronach lokalnych firm i w małych sklepach internetowych. Bez obietnic pozycji i bez wymyślonych liczb.";
const URL = "https://scsweb.pl/blog/";

export const Route = createFileRoute("/blog/")({
  component: BlogIndex,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "pl_PL" },
      { property: "og:url", content: URL },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: URL }],
  }),
});

function BlogIndex() {
  return (
    <PageShell>
      <section className="border-b border-hairline">
        <div className="mx-auto max-w-[1200px] px-6 py-14 md:px-10 md:py-20">
          <p className="eyebrow mb-3">Blog</p>
          <h1 className="display text-[clamp(2rem,5vw,3.4rem)] leading-[1.05] font-bold">
            Co naprawdę działa na stronach małych firm
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Piszę tu tylko o rzeczach, które sam zrobiłem i mogę pokazać. Bez obietnic pierwszego
            miejsca w Google, bez wymyślonych statystyk i bez tekstów pisanych po to, żeby cokolwiek
            było na blogu.
          </p>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-[1200px] px-6 py-14 md:px-10 md:py-20">
          <div className="border-t border-hairline">
            {WPISY.map((w) => (
              <article key={w.slug} className="border-b border-hairline py-8 md:py-10">
                <p className="text-sm text-muted-foreground">
                  <time dateTime={w.dataISO}>{w.data}</time>
                </p>
                <h2 className="display mt-2 text-[clamp(1.4rem,3vw,2rem)] font-semibold">
                  <a href={`/blog/${w.slug}/`} className="underline-offset-4 hover:underline">
                    {w.tytul}
                  </a>
                </h2>
                <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">{w.lead}</p>
                <a
                  href={`/blog/${w.slug}/`}
                  className="mt-5 inline-flex min-h-[44px] items-center gap-2 font-medium underline underline-offset-4 transition-opacity hover:opacity-70"
                >
                  Czytaj dalej
                  <span aria-hidden="true">→</span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
