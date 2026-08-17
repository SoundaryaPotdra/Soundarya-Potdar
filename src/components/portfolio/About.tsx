import { User } from "lucide-react";

export function About() {
  return (
    <section id="about" className="scroll-mt-24 px-5 py-14 lg:px-8">
      <div className="mx-auto max-w-7xl card-surface p-7 sm:p-10">
        <p className="section-label">
          <User className="h-4 w-4" /> About Me
        </p>
        <div className="mt-5 grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <h2 className="text-2xl font-extrabold leading-snug tracking-tight text-foreground sm:text-3xl">
            Passionate about building <span className="text-brand">impactful</span> solutions.
          </h2>
          <div className="space-y-4 text-[15px] leading-relaxed text-muted-foreground">
            <p>
            I'm a Computer Science graduate who enjoys building practical solutions that combine software development, artificial intelligence, cloud and data-driven technologies. 
            </p>
            <p>
            I believe technology should solve real problems, which is why I enjoy working on projects that range from intelligent systems and machine learning to cloud technologies and data engineering.
            </p>
            <p>
            Beyond technology, I enjoy photography, sketching, and exploring the night sky. My fascination with art and space constantly fuels my curiosity, creativity, and approach to problem-solving.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
