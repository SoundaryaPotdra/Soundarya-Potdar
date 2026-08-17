import { ArrowUp, Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border px-5 py-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 text-xs text-muted-foreground sm:flex-row">
        <p>© 2026 Soundarya Potdar. All rights reserved.</p>
        <p className="flex items-center gap-1.5">
          Built with <Heart className="h-3.5 w-3.5 fill-destructive text-destructive" /> and code
        </p>
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="inline-flex items-center gap-1.5 font-semibold text-foreground transition-colors hover:text-brand"
        >
          Back to Top <ArrowUp className="h-3.5 w-3.5" />
        </button>
      </div>
    </footer>
  );
}
