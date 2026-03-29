import { Button } from "@/components/ui/button";
import { Download, Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useState } from "react";

interface NavbarProps {
  darkMode: boolean;
  onToggleDark: () => void;
}

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar({ darkMode, onToggleDark }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "glass border-b border-white/5 shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#home"
          className="flex items-center gap-3"
          data-ocid="nav.link"
        >
          <div className="w-9 h-9 rounded-lg gradient-bg flex items-center justify-center text-white font-display font-bold text-sm shadow-glow">
            AR
          </div>
          <span className="font-display font-semibold tracking-widest text-sm text-foreground uppercase hidden sm:block">
            Alexander Reed
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200 tracking-wide"
              data-ocid="nav.link"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onToggleDark}
            className="w-9 h-9 rounded-full glass flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Toggle dark mode"
            data-ocid="nav.toggle"
          >
            {darkMode ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <Button
            variant="outline"
            size="sm"
            className="hidden sm:flex items-center gap-2 border-white/15 bg-white/5 hover:bg-white/10 text-foreground gradient-border"
            data-ocid="nav.button"
          >
            <Download size={14} />
            Download CV
          </Button>

          <button
            type="button"
            className="md:hidden w-9 h-9 rounded-full glass flex items-center justify-center"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle menu"
            data-ocid="nav.toggle"
          >
            {mobileOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden glass border-t border-white/5 px-6 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              onClick={() => setMobileOpen(false)}
              data-ocid="nav.link"
            >
              {link.label}
            </a>
          ))}
          <Button
            variant="outline"
            size="sm"
            className="w-fit flex items-center gap-2 border-white/15 bg-white/5"
            data-ocid="nav.button"
          >
            <Download size={14} />
            Download CV
          </Button>
        </div>
      )}
    </header>
  );
}
