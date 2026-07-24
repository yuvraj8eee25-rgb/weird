import { Scale } from "lucide-react";

const links = [
  { href: "#modes", label: "Training" },
  { href: "#hot-topics", label: "Hot Topics" },
  { href: "#referee", label: "AI Referee" },
  { href: "#about", label: "About" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-6">
        <a href="#top" className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-volt/15 text-volt ring-1 ring-volt/30">
            <Scale className="h-5 w-5" />
          </span>
          <span className="font-display text-lg font-semibold tracking-tight">
            Veritas
            <span className="ml-1 text-xs font-medium text-volt">/labs</span>
          </span>
        </a>
        <nav className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <a
          href="#referee"
          className="inline-flex h-9 items-center rounded-md bg-volt px-4 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.02]"
        >
          Enter arena
        </a>
      </div>
    </header>
  );
}
