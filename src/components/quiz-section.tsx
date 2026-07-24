import { useMemo, useState } from "react";
import { Brain, MessageSquare, Timer, Shield, Check, X } from "lucide-react";
import { fallacyQuestions } from "@/lib/quiz-data";

const modes = [
  {
    id: "fallacy",
    icon: Brain,
    title: "Fallacy Spotter",
    tag: "core",
    desc: "Rapid-fire pattern recognition. Learn to name what's actually wrong.",
    accent: "volt" as const,
  },
  {
    id: "rebuttal",
    icon: MessageSquare,
    title: "Rebuttal Lab",
    tag: "writing",
    desc: "Structured takedowns of real claims with AI feedback on your logic.",
    accent: "ember" as const,
  },
  {
    id: "speed",
    icon: Timer,
    title: "Speed Round",
    tag: "reflex",
    desc: "60 seconds. Ten fallacies. No second guesses. Streak or die.",
    accent: "volt" as const,
  },
  {
    id: "steelman",
    icon: Shield,
    title: "Steelman Gym",
    tag: "empathy",
    desc: "Rebuild the strongest version of the argument you disagree with.",
    accent: "ember" as const,
  },
];

export function QuizSection() {
  return (
    <section id="modes" className="border-b border-border/60 py-24">
      <div className="mx-auto w-full max-w-7xl px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="text-mono text-xs uppercase tracking-widest text-volt">
              /training
            </span>
            <h2 className="mt-2 font-display text-4xl font-semibold tracking-tight lg:text-5xl">
              Four gyms. One sharper mind.
            </h2>
            <p className="mt-3 max-w-2xl text-muted-foreground">
              Every mode is calibrated to a distinct skill of civil argumentation.
              Start with fallacies, graduate to steelmanning.
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {modes.map((m) => (
            <div
              key={m.id}
              className="card-panel group relative overflow-hidden p-6 transition-all hover:-translate-y-1 hover:border-volt/40"
            >
              <div
                className={`grid h-11 w-11 place-items-center rounded-lg ring-1 ${
                  m.accent === "volt"
                    ? "bg-volt/12 text-volt ring-volt/30"
                    : "bg-ember/12 text-ember ring-ember/30"
                }`}
              >
                <m.icon className="h-5 w-5" />
              </div>
              <div className="mt-5 flex items-center gap-2">
                <h3 className="font-display text-lg font-semibold">{m.title}</h3>
                <span className="text-mono rounded bg-secondary px-1.5 py-0.5 text-[10px] uppercase tracking-widest text-muted-foreground">
                  {m.tag}
                </span>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{m.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-14">
          <FallacyPlayable />
        </div>
      </div>
    </section>
  );
}

function FallacyPlayable() {
  const questions = useMemo(() => fallacyQuestions, []);
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const q = questions[i];
  const done = i >= questions.length;

  if (done) {
    return (
      <div className="card-panel mx-auto max-w-2xl p-8 text-center">
        <h3 className="font-display text-2xl">Round complete</h3>
        <p className="mt-2 text-muted-foreground">
          You scored{" "}
          <span className="text-mono text-volt">{score}</span> / {questions.length}.
        </p>
        <button
          onClick={() => {
            setI(0);
            setScore(0);
            setPicked(null);
          }}
          className="mt-6 inline-flex h-10 items-center rounded-md bg-volt px-5 text-sm font-semibold text-primary-foreground"
        >
          Play again
        </button>
      </div>
    );
  }

  function pick(idx: number) {
    if (picked !== null) return;
    setPicked(idx);
    if (idx === q.answer) setScore((s) => s + 1);
  }

  function next() {
    setPicked(null);
    setI((n) => n + 1);
  }

  return (
    <div className="card-panel mx-auto max-w-3xl p-8">
      <div className="flex items-center justify-between text-mono text-xs text-muted-foreground">
        <span>question {i + 1} / {questions.length}</span>
        <span className="text-volt">score {score}</span>
      </div>
      <p className="mt-5 font-display text-xl leading-snug text-foreground">
        "{q.statement}"
      </p>
      <div className="mt-6 grid gap-2 sm:grid-cols-2">
        {q.options.map((opt, idx) => {
          const isRight = idx === q.answer;
          const isPicked = picked === idx;
          const state =
            picked === null
              ? "idle"
              : isRight
                ? "right"
                : isPicked
                  ? "wrong"
                  : "muted";
          return (
            <button
              key={opt}
              onClick={() => pick(idx)}
              className={
                "flex items-center justify-between rounded-lg border px-4 py-3 text-left text-sm transition-all " +
                {
                  idle:
                    "border-border bg-panel-2 hover:border-volt/40 hover:bg-panel",
                  right: "border-volt/50 bg-volt/10 text-foreground",
                  wrong: "border-destructive/60 bg-destructive/10 text-foreground",
                  muted: "border-border bg-panel-2 opacity-60",
                }[state]
              }
            >
              <span>{opt}</span>
              {state === "right" && <Check className="h-4 w-4 text-volt" />}
              {state === "wrong" && <X className="h-4 w-4 text-destructive" />}
            </button>
          );
        })}
      </div>
      {picked !== null && (
        <div className="mt-5 rounded-lg border border-border bg-panel-2 p-4 text-sm text-muted-foreground">
          <span className="text-volt">Why: </span>
          {q.explanation}
        </div>
      )}
      <div className="mt-6 flex justify-end">
        <button
          onClick={next}
          disabled={picked === null}
          className="inline-flex h-10 items-center rounded-md bg-secondary px-5 text-sm font-semibold text-foreground disabled:opacity-40"
        >
          {i === questions.length - 1 ? "See result" : "Next"}
        </button>
      </div>
    </div>
  );
}
