import { useEffect, useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Gavel, Loader2, Send, Sparkles } from "lucide-react";
import { judgeDebate, type RefereeVerdict } from "@/lib/referee.functions";

type Turn = { side: "pro" | "con"; text: string };

const DEFAULT_TOPIC =
  "Universities should stop using standardized tests for admissions.";

export function RefereeArena() {
  const [topic, setTopic] = useState(DEFAULT_TOPIC);
  const [side, setSide] = useState<"pro" | "con">("pro");
  const [draft, setDraft] = useState("");
  const [turns, setTurns] = useState<Turn[]>([]);
  const [verdict, setVerdict] = useState<RefereeVerdict | null>(null);
  const [judging, setJudging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const judge = useServerFn(judgeDebate);

  useEffect(() => {
    function onTopic(e: Event) {
      const detail = (e as CustomEvent<string>).detail;
      if (typeof detail === "string" && detail.trim()) {
        setTopic(detail);
        setTurns([]);
        setVerdict(null);
      }
    }
    window.addEventListener("veritas:set-topic", onTopic);
    return () => window.removeEventListener("veritas:set-topic", onTopic);
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [turns.length]);

  function submitTurn() {
    const text = draft.trim();
    if (!text) return;
    setTurns((t) => [...t, { side, text }]);
    setDraft("");
    setSide((s) => (s === "pro" ? "con" : "pro"));
    setVerdict(null);
  }

  async function requestVerdict() {
    if (turns.length === 0) return;
    setJudging(true);
    setError(null);
    try {
      const v = await judge({ data: { topic, transcript: turns } });
      setVerdict(v);
    } catch (e) {
      setError(
        e instanceof Error ? e.message : "The referee couldn't reach a verdict.",
      );
    } finally {
      setJudging(false);
    }
  }

  return (
    <section id="referee" className="border-b border-border/60 py-24">
      <div className="mx-auto w-full max-w-7xl px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="text-mono text-xs uppercase tracking-widest text-volt">
              /ai-referee
            </span>
            <h2 className="mt-2 font-display text-4xl font-semibold tracking-tight lg:text-5xl">
              1v1 debate — judged live.
            </h2>
            <p className="mt-3 max-w-2xl text-muted-foreground">
              Alternate PRO and CON turns. When you're done, tap the gavel — the
              AI referee scores logic, evidence, and flags every fallacy.
            </p>
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.35fr_1fr]">
          <div className="card-panel flex flex-col overflow-hidden">
            <div className="border-b border-border bg-panel-2/60 p-5">
              <label className="text-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                Motion
              </label>
              <input
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="mt-1 w-full bg-transparent font-display text-lg font-semibold text-foreground outline-none"
              />
            </div>

            <div
              ref={scrollRef}
              className="max-h-[380px] min-h-[220px] space-y-3 overflow-y-auto p-5"
            >
              {turns.length === 0 && (
                <div className="grid h-full place-items-center py-12 text-center text-sm text-muted-foreground">
                  <div>
                    <Sparkles className="mx-auto mb-2 h-6 w-6 text-volt" />
                    Cast the first argument to start the round.
                  </div>
                </div>
              )}
              {turns.map((t, idx) => (
                <div
                  key={idx}
                  className={`flex ${t.side === "pro" ? "justify-start" : "justify-end"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-lg border p-3 text-sm ${
                      t.side === "pro"
                        ? "border-volt/30 bg-volt/8"
                        : "border-ember/30 bg-ember/8"
                    }`}
                  >
                    <div
                      className={`text-mono mb-1 text-[10px] uppercase tracking-widest ${
                        t.side === "pro" ? "text-volt" : "text-ember"
                      }`}
                    >
                      {t.side}
                    </div>
                    <p className="text-foreground/90">{t.text}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-border p-4">
              <div className="mb-2 flex gap-1">
                {(["pro", "con"] as const).map((s) => (
                  <button
                    key={s}
                    onClick={() => setSide(s)}
                    className={`text-mono rounded-md px-3 py-1 text-xs uppercase tracking-widest transition-colors ${
                      side === s
                        ? s === "pro"
                          ? "bg-volt/20 text-volt ring-1 ring-volt/40"
                          : "bg-ember/20 text-ember ring-1 ring-ember/40"
                        : "bg-secondary text-muted-foreground"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
              <div className="flex items-end gap-2">
                <textarea
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
                      e.preventDefault();
                      submitTurn();
                    }
                  }}
                  rows={2}
                  placeholder={`Make your ${side.toUpperCase()} argument… (⌘/Ctrl + Enter)`}
                  className="min-h-[64px] flex-1 resize-none rounded-md border border-border bg-panel-2 p-3 text-sm text-foreground outline-none focus:border-volt/60"
                />
                <button
                  onClick={submitTurn}
                  disabled={!draft.trim()}
                  className="inline-flex h-11 items-center gap-1.5 rounded-md bg-volt px-4 text-sm font-semibold text-primary-foreground disabled:opacity-40"
                >
                  <Send className="h-4 w-4" /> Cast
                </button>
              </div>
              <div className="mt-3 flex items-center justify-between text-xs">
                <span className="text-mono text-muted-foreground">
                  {turns.length} turn{turns.length === 1 ? "" : "s"} cast
                </span>
                <button
                  onClick={requestVerdict}
                  disabled={turns.length === 0 || judging}
                  className="inline-flex h-9 items-center gap-1.5 rounded-md bg-ember px-4 text-sm font-semibold text-accent-foreground disabled:opacity-40"
                >
                  {judging ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Gavel className="h-4 w-4" />
                  )}
                  {judging ? "Judging…" : "Call the referee"}
                </button>
              </div>
            </div>
          </div>

          <VerdictPanel verdict={verdict} error={error} loading={judging} />
        </div>
      </div>
    </section>
  );
}

function VerdictPanel({
  verdict,
  loading,
  error,
}: {
  verdict: RefereeVerdict | null;
  loading: boolean;
  error: string | null;
}) {
  return (
    <div className="card-panel p-6">
      <div className="flex items-center gap-2 text-mono text-[11px] uppercase tracking-widest text-muted-foreground">
        <Gavel className="h-3.5 w-3.5" /> Referee scoreboard
      </div>

      {!verdict && !loading && !error && (
        <p className="mt-6 text-sm text-muted-foreground">
          Score card appears here once the referee delivers a verdict. Judgement
          covers logic, evidence, and fallacies detected on both sides.
        </p>
      )}
      {loading && (
        <div className="mt-8 flex items-center gap-2 text-sm text-muted-foreground">
          <Loader2 className="h-4 w-4 animate-spin text-volt" /> Weighing the arguments…
        </div>
      )}
      {error && (
        <p className="mt-6 rounded-md border border-destructive/40 bg-destructive/10 p-3 text-sm text-destructive-foreground">
          {error}
        </p>
      )}

      {verdict && (
        <div className="mt-4 space-y-5">
          <div className="grid grid-cols-2 gap-3">
            <ScoreTile label="PRO" score={verdict.proScore} accent="volt" />
            <ScoreTile label="CON" score={verdict.conScore} accent="ember" />
          </div>
          <MetricRow label="Logic" pro={verdict.logic.pro} con={verdict.logic.con} />
          <MetricRow label="Evidence" pro={verdict.evidence.pro} con={verdict.evidence.con} />
          <div className="grid grid-cols-2 gap-3">
            <FallacyList side="PRO" items={verdict.fallacies.pro} accent="volt" />
            <FallacyList side="CON" items={verdict.fallacies.con} accent="ember" />
          </div>
          <div className="rounded-md border border-volt/30 bg-volt/8 p-4">
            <div className="text-mono text-[10px] uppercase tracking-widest text-volt">
              Winner · {verdict.winner}
            </div>
            <p className="mt-2 text-sm text-foreground/90">{verdict.commentary}</p>
          </div>
        </div>
      )}
    </div>
  );
}

function ScoreTile({
  label,
  score,
  accent,
}: {
  label: string;
  score: number;
  accent: "volt" | "ember";
}) {
  return (
    <div
      className={`rounded-lg border p-4 ${
        accent === "volt"
          ? "border-volt/40 bg-volt/10"
          : "border-ember/40 bg-ember/10"
      }`}
    >
      <div
        className={`text-mono text-xs uppercase tracking-widest ${
          accent === "volt" ? "text-volt" : "text-ember"
        }`}
      >
        {label}
      </div>
      <div className="mt-1 font-display text-3xl font-semibold text-foreground">
        {score}
      </div>
    </div>
  );
}

function MetricRow({
  label,
  pro,
  con,
}: {
  label: string;
  pro: number;
  con: number;
}) {
  return (
    <div>
      <div className="mb-1 flex items-center justify-between text-xs">
        <span className="text-muted-foreground">{label}</span>
        <span className="text-mono text-muted-foreground">
          <span className="text-volt">{pro}</span>
          {" · "}
          <span className="text-ember">{con}</span>
        </span>
      </div>
      <div className="flex h-1.5 overflow-hidden rounded-full bg-panel-2">
        <div className="h-full bg-volt" style={{ width: `${pro / 2}%` }} />
        <div className="h-full bg-ember" style={{ width: `${con / 2}%` }} />
      </div>
    </div>
  );
}

function FallacyList({
  side,
  items,
  accent,
}: {
  side: string;
  items: string[];
  accent: "volt" | "ember";
}) {
  return (
    <div className="rounded-md border border-border bg-panel-2 p-3">
      <div
        className={`text-mono text-[10px] uppercase tracking-widest ${
          accent === "volt" ? "text-volt" : "text-ember"
        }`}
      >
        {side} fallacies
      </div>
      {items.length === 0 ? (
        <div className="mt-1 text-xs text-muted-foreground">none flagged</div>
      ) : (
        <ul className="mt-1 space-y-0.5 text-xs text-foreground/90">
          {items.map((f) => (
            <li key={f}>· {f}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
