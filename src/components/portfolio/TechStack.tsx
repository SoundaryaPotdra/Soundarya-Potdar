import { Blocks, Brain, Code2, Monitor, Wrench } from "lucide-react";
import { TECH_STACK } from "@/data/portfolio";

const icons = { code: Code2, brain: Brain, monitor: Monitor, wrench: Wrench } as const;

export function TechStack() {
  return (
    <section id="skills" className="scroll-mt-24 px-5 py-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex justify-center">
          <p className="section-label">
            <Blocks className="h-4 w-4" /> Tech Stack
          </p>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TECH_STACK.map((group) => {
            const Icon = icons[group.icon as keyof typeof icons];
            return (
              <div
                key={group.title}
                className="card-surface p-6 transition-all hover:-translate-y-1 hover:border-brand/40"
              >
                <div className="flex items-center gap-2">
                  <Icon className="h-5 w-5 text-brand" />
                  <h3 className="text-base font-bold text-brand">{group.title}</h3>
                </div>
                <ul className="mt-4 space-y-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-sm text-muted-foreground"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
