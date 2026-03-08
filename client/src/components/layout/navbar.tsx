import { useEffect, useState, useCallback } from "react";
import { Menu, X } from "lucide-react";
import { ModeToggle } from "@/components/ui/mode-toggle";
import { Button } from "@/components/ui/button";
import { cn, smoothScrollToElement } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

interface NavItem {
  label: string;
  href: string;
}

const navItems: NavItem[] = [
  { label: "About", href: "#hero" },
  { label: "Resume", href: "#resume" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("hero");

  const updateScrollState = useCallback(() => {
    const scrollY = window.scrollY;
    setScrolled(scrollY > 10);

    // Scroll progress
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(scrollY / docHeight, 1) : 0;
    setScrollProgress(progress);

    // Active section detection
    const sections = navItems.map(item => item.href.substring(1));
    for (let i = sections.length - 1; i >= 0; i--) {
      const el = document.getElementById(sections[i]);
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= 120) {
          setActiveSection(sections[i]);
          break;
        }
      }
    }
  }, []);

  useEffect(() => {
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, [updateScrollState]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileMenuOpen]);

  return (
    <>
      {/* Scroll progress bar */}
      <div
        className="scroll-progress"
        style={{ width: `${scrollProgress * 100}%` }}
        role="progressbar"
        aria-valuenow={Math.round(scrollProgress * 100)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Reading progress"
      />

      <header
        className={cn(
          "fixed top-0 w-full z-50 transition-all duration-500",
          "glass-nav",
          scrolled && "scrolled"
        )}
      >
        <nav className="container mx-auto px-4 py-3 md:py-4 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => smoothScrollToElement("hero")}
            className="flex items-center gap-2.5 group"
            aria-label="Go to top"
          >
            <div className="h-9 w-10 md:h-10 md:w-12 bg-gradient-to-br from-blue-500 to-violet-600 text-white rounded-xl flex items-center justify-center font-bold text-lg md:text-xl shadow-md group-hover:shadow-lg group-hover:shadow-blue-500/20 transition-all duration-300 group-hover:scale-105">
              JK
            </div>
            <span className="font-semibold text-base md:text-lg hidden sm:block text-foreground tracking-tight">
              Joshua Kessell
            </span>
          </button>

          {/* Desktop nav links */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const sectionId = item.href.substring(1);
              const isActive = activeSection === sectionId;
              return (
                <button
                  key={item.label}
                  onClick={() => smoothScrollToElement(sectionId)}
                  className={cn(
                    "relative px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-200",
                    isActive
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                  aria-label={`Navigate to ${item.label} section`}
                  aria-current={isActive ? "true" : undefined}
                >
                  {item.label}
                  {isActive && (
                    <motion.div
                      layoutId="nav-indicator"
                      className="absolute inset-0 rounded-lg bg-accent"
                      style={{ zIndex: -1 }}
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-2 md:gap-3">
            <ModeToggle />

            <Button
              variant="ghost"
              size="icon"
              className="md:hidden w-10 h-10 rounded-full"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle mobile menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>

            <Button
              className="hidden sm:inline-flex bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-white shadow-md hover:shadow-lg hover:shadow-blue-500/20 transition-all duration-300"
              onClick={() => smoothScrollToElement("contact")}
            >
              Let's Connect
            </Button>
          </div>
        </nav>

        {/* Mobile slide-in menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
              className="md:hidden overflow-hidden border-t border-border/50"
            >
              <div className="px-4 py-4 flex flex-col gap-1">
                {navItems.map((item, index) => {
                  const sectionId = item.href.substring(1);
                  const isActive = activeSection === sectionId;
                  return (
                    <motion.button
                      key={item.label}
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      onClick={() => {
                        smoothScrollToElement(sectionId);
                        setMobileMenuOpen(false);
                      }}
                      className={cn(
                        "py-3 px-4 text-left text-base font-medium rounded-lg transition-colors",
                        isActive
                          ? "text-foreground bg-accent"
                          : "text-muted-foreground hover:text-foreground hover:bg-accent/50"
                      )}
                      aria-label={`Navigate to ${item.label} section`}
                    >
                      {item.label}
                    </motion.button>
                  );
                })}

                <Button
                  className="mt-2 w-full bg-gradient-to-r from-blue-600 to-violet-600 text-white"
                  onClick={() => {
                    smoothScrollToElement("contact");
                    setMobileMenuOpen(false);
                  }}
                >
                  Let's Connect
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
