import { Scale } from "lucide-react";

export function SiteFooter() {
  return (
    <footer id="about" className="border-t border-border/60 py-14">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-6 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-volt/15 text-volt ring-1 ring-volt/30">
              <Scale className="h-5 w-5" />
            </span>
            <span className="font-display text-lg font-semibold">Veritas /labs</span>
          </div>
          <p className="mt-4 max-w-md text-sm text-muted-foreground">
            A debate gym for the algorithmic age. We train logic, evidence, and
            steelmanning — the muscles good arguments are made of.
          </p>
        </div>
        <div>
          <div className="text-mono text-xs uppercase tracking-widest text-muted-foreground">
            Product
          </div>
          <ul className="mt-3 space-y-2 text-sm">
            <li><a href="#modes" className="hover:text-volt">Training modes</a></li>
            <li><a href="#hot-topics" className="hover:text-volt">Hot topics</a></li>
            <li><a href="#referee" className="hover:text-volt">AI referee</a></li>
          </ul>
        </div>
        <div>
          <div className="text-mono text-xs uppercase tracking-widest text-muted-foreground">
            Sourced from
          </div>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li>GNews · headlines</li>
            <li>Lovable AI · referee model</li>
            <li>Firebase · accounts & scores</li>
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-10 flex w-full max-w-7xl items-center justify-between border-t border-border/60 px-6 pt-6 text-xs text-muted-foreground">
        <span>© {new Date().getFullYear()} Veritas Labs</span>
        <span className="text-mono">v2.0 · desktop-first</span>
      </div>
    </footer>
  );
}
