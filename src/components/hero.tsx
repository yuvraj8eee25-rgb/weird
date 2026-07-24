import { Sparkles, Zap, Flame } from "lucide-react";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-border/60">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-[-20%] h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-volt/15 blur-3xl" />
        <div className="absolute right-[-8%] bottom-[-30%] h-[440px] w-[520px] rounded-full bg-ember/15 blur-3xl" />
      </div>
      <div className="mx-auto grid w-full max-w-7xl gap-12 px-6 py-24 lg:grid-cols-[1.15fr_0.85fr] lg:py-32">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-volt/30 bg-volt/10 px-3 py-1 text-xs font-medium uppercase tracking-widest text-volt">
            <Sparkles className="h-3.5 w-3.5" /> Argue smarter, not louder
          </span>
          <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.05] tracking-tight text-foreground lg:text-7xl">
            Train your mind to <span className="text-volt">win the debate</span>.
            Live-judged by <span className="text-ember">AI</span>.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">
            Veritas is a rigorous debate gym: spot fallacies, build steelmen, and
            fight 1v1 rounds refereed by an impartial AI judge scoring logic,
            evidence, and clean argumentation.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#referee"
              className="inline-flex h-11 items-center gap-2 rounded-md bg-volt px-5 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.02]"
            >
              <Zap className="h-4 w-4" /> Start 1v1 debate
            </a>
            <a
              href="#modes"
              className="inline-flex h-11 items-center rounded-md border border-border bg-secondary/60 px-5 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
            >
              Practice modes
            </a>
          </div>
          <dl className="mt-10 grid max-w-lg grid-cols-3 gap-6 text-sm">
            {[
              { k: "12k+", v: "rounds judged" },
              { k: "38", v: "fallacies tracked" },
              { k: "< 3s", v: "verdict latency" },
            ].map((s) => (
              <div key={s.v}>
                <dt className="font-display text-2xl text-foreground">{s.k}</dt>
                <dd className="text-muted-foreground">{s.v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="relative">
          <div className="card-panel relative overflow-hidden p-6 shadow-glow">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span className="text-mono">round 07 · live</span>
              <span className="inline-flex items-center gap-1.5 text-volt">
                <span className="h-2 w-2 animate-pulse rounded-full bg-volt" />
                referee online
              </span>
            </div>
            <div className="mt-4 rounded-lg border border-border bg-panel-2 p-4">
              <div className="text-xs uppercase tracking-wider text-muted-foreground">
                Motion
              </div>
              <div className="mt-1 font-display text-lg text-foreground">
                Social media companies should be liable for algorithmic harm.
              </div>
            </div>
            <div className="mt-4 grid gap-3">
              <TurnCard
                side="PRO"
                accent="volt"
                text="Recommender systems are engineered products; when they systematically push self-harm content to minors, product liability is the appropriate legal frame."
                score={82}
              />
              <TurnCard
                side="CON"
                accent="ember"
                text="Section 230-style protections keep platforms open. Liability shifts speech decisions to lawyers, not communities, and chills legitimate speech."
                score={74}
              />
            </div>
            <div className="mt-4 flex items-center justify-between rounded-lg border border-volt/30 bg-volt/10 p-3 text-sm">
              <span className="inline-flex items-center gap-2 text-volt">
                <Flame className="h-4 w-4" /> AI verdict
              </span>
              <span className="text-muted-foreground">
                PRO edges out on evidence · CON strong on logic
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TurnCard({
  side,
  text,
  score,
  accent,
}: {
  side: string;
  text: string;
  score: number;
  accent: "volt" | "ember";
}) {
  return (
    <div className="rounded-lg border border-border bg-panel p-3">
      <div className="flex items-center justify-between">
        <span
          className={`text-mono text-xs font-semibold ${
            accent === "volt" ? "text-volt" : "text-ember"
          }`}
        >
          {side}
        </span>
        <span className="text-mono text-xs text-muted-foreground">
          score {score}
        </span>
      </div>
      <p className="mt-1.5 text-sm text-foreground/90">{text}</p>
    </div>
  );
}
