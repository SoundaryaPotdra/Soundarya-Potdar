import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import desk from "@/assets/contact-desk.jpg";
import { CONTACT } from "@/data/portfolio";

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 px-5 py-10 lg:px-8">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-2xl border border-border bg-brand-soft shadow-card">
        <div className="grid items-center gap-8 p-8 sm:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)_minmax(0,0.7fr)]">
          <div>
            <h2 className="text-2xl font-extrabold leading-snug tracking-tight text-foreground sm:text-3xl">
              Let's build something <span className="text-brand">amazing</span> together.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              I'm always open to discussing new projects, ideas and opportunities.
            </p>
            <a
              href={`mailto:${CONTACT.email}`}
              className="group mt-6 inline-flex items-center gap-2 rounded-lg bg-brand px-6 py-3 text-sm font-semibold text-brand-foreground shadow-card transition-all hover:brightness-110"
            >
              Let's Connect
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>

          <ul className="space-y-4 text-sm">
            <li className="flex items-center gap-3">
              <Mail className="h-5 w-5 shrink-0 text-brand" />
              <a
                href={`mailto:${CONTACT.email}`}
                className="min-w-0 break-all text-foreground hover:text-brand"
              >
                {CONTACT.email}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="h-5 w-5 shrink-0 text-brand" />
              <a href={`tel:${CONTACT.phone}`} className="text-foreground hover:text-brand">
                {CONTACT.phone}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <MapPin className="h-5 w-5 shrink-0 text-brand" />
              <span className="text-foreground">{CONTACT.location}</span>
            </li>
          </ul>

          <img
            src={desk}
            alt="Laptop with code, coffee mug and plant on a desk"
            loading="lazy"
            width={1000}
            height={700}
            className="hidden rounded-xl lg:block"
          />
        </div>
      </div>
    </section>
  );
}
