import { Github, Linkedin } from "lucide-react";
import { smoothScrollToElement } from "@/lib/utils";

const navLinks = [
  { label: "About", target: "hero" },
  { label: "Resume", target: "resume" },
  { label: "Projects", target: "projects" },
  { label: "Contact", target: "contact" },
];

const socialLinks = [
  { label: "GitHub", href: "https://github.com/joshuakessell", icon: Github },
  { label: "LinkedIn", href: "https://linkedin.com/in/joshuakessell", icon: Linkedin },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-border/30">
      {/* Gradient top line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />

      <div className="container mx-auto px-4 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo + tagline */}
          <div className="flex items-center gap-3">
            <div className="h-8 w-10 bg-gradient-to-br from-blue-500 to-violet-600 text-white rounded-lg flex items-center justify-center font-bold text-sm shadow-sm">
              JK
            </div>
            <div>
              <span className="font-semibold text-sm">Joshua Kessell</span>
              <span className="text-muted-foreground text-xs ml-2 hidden sm:inline">
                — Full Stack Developer
              </span>
            </div>
          </div>

          {/* Nav links */}
          <div className="flex items-center gap-6">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => smoothScrollToElement(link.target)}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Social icons */}
          <div className="flex items-center gap-3">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-accent transition-all duration-200"
                aria-label={social.label}
              >
                <social.icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 pt-6 border-t border-border/20 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-muted-foreground">
            &copy; {currentYear} Joshua Kessell. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground/60">
            Built with <span className="text-red-400">♥</span> · Crafted for performance
          </p>
        </div>
      </div>
    </footer>
  );
}
