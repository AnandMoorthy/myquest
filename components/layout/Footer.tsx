import { Mail } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { withBasePath } from "@/lib/basePath";

const footerLinks = [
  { label: "Privacy", href: withBasePath("/privacy") },
  { label: "Terms", href: withBasePath("/terms") },
  { label: "Contact", href: withBasePath("/#contact") },
];

export function Footer() {
  return (
    <footer className="border-t border-foreground/8 bg-white/60 px-6 py-12 backdrop-blur-sm lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-8 sm:flex-row">
        <div className="flex flex-col items-center gap-3 sm:items-start">
          <Logo href="#" />
          <p className="text-sm text-muted">
            © {new Date().getFullYear()} MyQuest. All rights reserved.
          </p>
        </div>

        <nav aria-label="Footer links" className="flex gap-6">
          {footerLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-semibold text-muted transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="mailto:hello@myquest.live"
          aria-label="Email MyQuest"
          className="inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-muted transition-colors hover:bg-primary/10 hover:text-primary"
        >
          <Mail className="h-4 w-4" />
          hello@myquest.live
        </a>
      </div>
    </footer>
  );
}
