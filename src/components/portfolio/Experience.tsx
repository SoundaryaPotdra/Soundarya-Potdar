import { Briefcase } from "lucide-react";
import { EXPERIENCE } from "@/data/portfolio";

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 px-5 py-6 lg:px-8">
      <div className="mx-auto max-w-7xl card-surface p-7 sm:p-9">
        <p className="section-label">
          <Briefcase className="h-4 w-4" /> Experience
        </p>

        <div className="mt-6 border-l-2 border-brand/25 pl-6">
          <span className="relative -left-[31px] top-1.5 block h-3 w-3 rounded-full bg-brand" />
          <div className="-mt-4 grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4">
            <div className="min-w-0">
              <h3 className="text-lg font-bold text-foreground">{EXPERIENCE.company}</h3>
              <p className="text-sm font-medium text-muted-foreground">{EXPERIENCE.role}</p>
            </div>
            <span className="shrink-0 pill">{EXPERIENCE.period}</span>
          </div>
          <ul className="mt-4 space-y-2">
            {EXPERIENCE.bullets.map((bullet) => (
              <li key={bullet} className="flex gap-2.5 text-sm text-muted-foreground">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                {bullet}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
