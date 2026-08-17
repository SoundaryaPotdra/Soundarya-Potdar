import { ExternalLink, ScrollText } from "lucide-react";
import { RESEARCH } from "@/data/portfolio";

export function Research() {
  return (
    <section id="research" className="scroll-mt-24 px-5 py-8 lg:px-8">
      <div className="mx-auto max-w-7xl card-surface overflow-hidden">
        <div className="grid gap-8 p-7 sm:p-10 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
          <div>
            <p className="section-label">
              <ScrollText className="h-4 w-4" /> Research
            </p>
            <h2 className="mt-4 text-xl font-extrabold leading-snug tracking-tight text-foreground sm:text-2xl">
              {RESEARCH.title}
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
              {RESEARCH.description}
            </p>
            <div className="mt-5 flex flex-wrap gap-1.5">
              {RESEARCH.tags.map((tag) => (
                <span key={tag} className="pill">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-center rounded-xl bg-brand-soft p-6">
            <p className="font-mono text-xs uppercase tracking-widest text-brand">Research Paper</p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Tri-modal fusion of text, image and emoji signals for code-mixed social media
              sentiment analysis.
            </p>
            <a
              href={RESEARCH.url}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center justify-center gap-2 rounded-lg bg-brand px-5 py-3 text-sm font-semibold text-brand-foreground shadow-card transition-all hover:brightness-110"
            >
              View Research Paper <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
