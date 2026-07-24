import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { ExternalLink, Newspaper, Radio } from "lucide-react";
import { getHotTopics } from "@/lib/news.functions";

export function HotTopics() {
  const fn = useServerFn(getHotTopics);
  const { data, isLoading } = useQuery({
    queryKey: ["hot-topics"],
    queryFn: () => fn({}),
    staleTime: 5 * 60 * 1000,
  });

  const items = data?.items ?? [];
  const live = data?.live ?? false;

  return (
    <section id="hot-topics" className="border-b border-border/60 py-24">
      <div className="mx-auto w-full max-w-7xl px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="text-mono text-xs uppercase tracking-widest text-ember">
              /hot-topics
            </span>
            <h2 className="mt-2 font-display text-4xl font-semibold tracking-tight lg:text-5xl">
              Debate what the world is arguing about — right now.
            </h2>
            <p className="mt-3 max-w-2xl text-muted-foreground">
              Live headlines from GNews, seeded straight into the arena. Pick a
              story and let the AI referee scoreboard your take.
            </p>
          </div>
          <span
            className={`text-mono inline-flex h-8 items-center gap-2 self-start rounded-full border px-3 text-xs ${
              live
                ? "border-volt/40 bg-volt/10 text-volt"
                : "border-border bg-secondary text-muted-foreground"
            }`}
          >
            <Radio className="h-3.5 w-3.5" />
            {live ? "live · GNews" : "demo feed"}
          </span>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {isLoading &&
            Array.from({ length: 6 }).map((_, k) => (
              <div key={k} className="card-panel h-52 animate-pulse p-6" />
            ))}
          {items.map((t) => (
            <article
              key={t.url}
              className="card-panel group flex flex-col p-6 transition-all hover:-translate-y-1 hover:border-ember/40"
            >
              <div className="flex items-center gap-2 text-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                <Newspaper className="h-3.5 w-3.5" />
                <span>{t.source}</span>
                <span>·</span>
                <time>{new Date(t.publishedAt).toLocaleDateString()}</time>
              </div>
              <h3 className="mt-3 font-display text-lg font-semibold leading-snug text-foreground">
                {t.title}
              </h3>
              <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">
                {t.description}
              </p>
              <div className="mt-auto flex items-center justify-between pt-5">
                <a
                  href={`#referee?topic=${encodeURIComponent(t.title)}`}
                  className="inline-flex h-9 items-center rounded-md bg-volt/15 px-3 text-xs font-semibold text-volt ring-1 ring-volt/30 hover:bg-volt/25"
                  onClick={() => {
                    try {
                      window.dispatchEvent(
                        new CustomEvent("veritas:set-topic", { detail: t.title }),
                      );
                    } catch {}
                  }}
                >
                  Debate this
                </a>
                <a
                  href={t.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
                >
                  source <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
