import {
  ArrowRight,
  Github,
  Linkedin,
  Mail,
  Rocket,
  Users,
  MapPin,
} from "lucide-react";
import portrait from "@/assets/portrait.png";
import { LINKS } from "@/data/portfolio";
import { scrollToSection } from "@/lib/scroll";

const socials = [
  { icon: Github, href: LINKS.github, label: "GitHub" },
  { icon: Linkedin, href: LINKS.linkedin, label: "LinkedIn" },
  { icon: Mail, href: LINKS.email, label: "Email" },
];

export function Hero() {
  return (
    <section
      id="home"
      className="scroll-mt-24 px-5 pt-28 pb-12 lg:px-8 lg:pt-32"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        {/* LEFT — INTRODUCTION */}
        <div className="reveal">
          <p className="text-lg font-medium text-brand">Hi, I'm</p>

          <h1 className="mt-2 text-4xl font-extrabold leading-[1.05] tracking-tight text-foreground sm:text-6xl">
            Soundarya <span className="text-brand">Potdar</span>
          </h1>

          <p className="mt-4 text-xl font-bold text-foreground sm:text-2xl">
            Software Engineer
          </p>

          <p className="mt-2 text-sm font-medium text-muted-foreground sm:text-base">
            AI <span className="text-brand">•</span> Computer Vision{" "}
            <span className="text-brand">•</span> Full-Stack Development
          </p>

          <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
            I develop practical, scalable, and technology-driven solutions by combining software engineering, artificial intelligence, data engineering and cloud technologies. I'm passionate about transforming ideas into applications that solve real-world problems.
          </p>

          <div className="mt-8">
            <button
              onClick={() => scrollToSection("projects")}
              className="group inline-flex items-center gap-2 rounded-lg bg-brand px-6 py-3 text-sm font-semibold text-brand-foreground shadow-card transition-all hover:brightness-110"
            >
              View My Work
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          <div className="mt-8 flex items-center gap-3">
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target="_blank"
                rel="noreferrer"
                className="grid h-11 w-11 place-items-center rounded-xl border border-border bg-card text-foreground shadow-card transition-all hover:-translate-y-0.5 hover:text-brand"
              >
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>

        {/* RIGHT — HERO VISUAL */}
        <div className="relative reveal flex min-h-[620px] items-center justify-center lg:pl-4">
          
          {/* Dark blue background shape */}
          <div className="absolute left-[16%] top-[12%] h-[380px] w-[330px] rotate-[0deg] rounded-[28px] bg-brand-soft sm:h-[400px] sm:w-[360px]" />

          {/* Bright blue background shape */}
          <div className="absolute bottom-[6%] left-[3%] h-[185px] w-[210px] -rotate-[0deg] rounded-[28px] bg-brand/60 sm:h-[250px] sm:w-[250px]" />

          {/* Code card */}
          <div className="absolute -right-2 top-0 hidden w-56 rounded-2xl bg-foreground/70 p-5 font-mono text-[11px] leading-6 text-background/80 xl:block">
            <div className="opacity-60">function solve(problem) {"{"}</div>
            <div className="pl-5">focus();</div>
            <div className="pl-5">learn();</div>
            <div className="pl-5">build();</div>
            <div className="pl-5">return impact;</div>
            <div className="opacity-60">{"}"}</div>
          </div>

          {/* Portrait */}
          <div className="relative z-[2] mt-4 w-[70%] max-w-[420px] overflow-hidden rounded-[28px] sm:w-[75%]">
            <img
              src={portrait}
              alt="Portrait of Soundarya Potdar, software engineer"
              width={912}
              height={1104}
              className="block h-auto w-full object-cover"
            />
          </div>

          {/* Floating information card */}
          <div className="absolute bottom-[1%] right-[0%] z-[4] w-[270px] rounded-[22px] border border-border bg-background/95 p-5 shadow-2xl backdrop-blur-md sm:right-[0%] sm:w-[285px]">

            {/* Exploring */}
            <div className="flex gap-3">
              <div className="mt-0.5 shrink-0 text-brand">
                <Users className="h-5 w-5" />
              </div>

              <div>
                <p className="text-sm font-semibold text-brand">
                  Exploring
                </p>

                <p className="mt-1 text-xs font-medium leading-5 text-muted-foreground">
                  Generative AI <span className="text-brand">•</span> Full-Stack{" "}
                  <span className="text-brand">•</span> Data Engineering
                </p>
              </div>
            </div>

            <div className="my-4 h-px bg-border" />

            {/* Based In */}
            <div className="flex gap-3">
              <div className="mt-0.5 shrink-0 text-brand">
                <MapPin className="h-5 w-5" />
              </div>

              <div>
                <p className="text-sm font-semibold text-brand">
                  Based in
                </p>

                <p className="mt-1 text-xs font-medium leading-5 text-muted-foreground">
                  Kolhapur, Maharashtra, India
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}