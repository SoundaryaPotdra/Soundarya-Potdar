import { ArrowRight, Code2, ExternalLink, FileText, Github } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";
import { scrollToSection } from "@/lib/scroll";
import imgSentiment from "@/assets/project-sentiment.png";
import imgClassroom from "@/assets/project-classroom.png";
import imgSCM from "@/assets/project-SCM.png";
import imgAssis from "@/assets/project-assistant.png";
import imgDashboard from "@/assets/project-dashboard.jpg";
import imgMouse from "@/assets/project-virtualmouse.jpg";

const covers = [imgSentiment, imgClassroom, imgSCM, imgAssis, imgDashboard,imgMouse];

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 px-5 py-14 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4">
          <p className="section-label min-w-0">
            <Code2 className="h-4 w-4" /> Featured Projects
          </p>
          <button
            onClick={() => scrollToSection("research")}
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-brand hover:underline"
          >
            View Research <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, i) => (
            <article
              key={project.title}
              className="card-surface flex flex-col overflow-hidden transition-all hover:-translate-y-1 hover:border-brand/40"
            >
              <img
                src={covers[i]}
                alt={project.title}
                loading="lazy"
                width={820}
                height={512}
                className="h-44 w-full object-cover"
              />
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-base font-bold leading-snug text-foreground">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {project.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span key={tag} className="pill">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="mt-auto flex items-center justify-between gap-3 border-t border-border pt-4 mt-5">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub repository"
                    className="text-foreground transition-colors hover:text-brand"
                  >
                    <Github className="h-5 w-5" />
                  </a>
                  {project.paper ? (
                    <a
                      href={project.paper}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline"
                    >
                      Research Paper <FileText className="h-4 w-4" />
                    </a>
                  ) : (
                    <a
                      href={project.external}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Open project"
                      className="text-foreground transition-colors hover:text-brand"
                    >
                      <ExternalLink className="h-5 w-5" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
