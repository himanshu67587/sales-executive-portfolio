import { Toaster } from "@/components/ui/sonner";
import { useEffect, useState } from "react";
import About from "./components/About";
import Contact from "./components/Contact";
import Experience from "./components/Experience";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Skills from "./components/Skills";

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const stored = localStorage.getItem("darkMode");
    return stored !== null ? stored === "true" : true;
  });

  useEffect(() => {
    const html = document.documentElement;
    if (darkMode) {
      html.classList.add("dark");
    } else {
      html.classList.remove("dark");
    }
    localStorage.setItem("darkMode", String(darkMode));
  }, [darkMode]);

  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-x-hidden">
      {/* Background particle dots */}
      <ParticleBackground />

      {/* Corner glow accents */}
      <div
        className="fixed top-0 left-0 w-[600px] h-[600px] rounded-full pointer-events-none z-0"
        style={{
          background:
            "radial-gradient(circle, rgba(76,42,144,0.25) 0%, transparent 70%)",
          transform: "translate(-30%, -30%)",
        }}
      />
      <div
        className="fixed bottom-0 right-0 w-[600px] h-[600px] rounded-full pointer-events-none z-0"
        style={{
          background:
            "radial-gradient(circle, rgba(109,40,217,0.2) 0%, transparent 70%)",
          transform: "translate(30%, 30%)",
        }}
      />

      <Navbar darkMode={darkMode} onToggleDark={() => setDarkMode((d) => !d)} />

      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Contact />
      </main>

      <Footer />
      <Toaster />
    </div>
  );
}

function ParticleBackground() {
  const particles = Array.from({ length: 60 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    size: Math.random() * 2 + 1,
    opacity: Math.random() * 0.5 + 0.1,
    animDelay: `${Math.random() * 8}s`,
    animDuration: `${Math.random() * 4 + 4}s`,
  }));

  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: p.left,
            top: p.top,
            width: `${p.size}px`,
            height: `${p.size}px`,
            background: `rgba(168, 85, 247, ${p.opacity})`,
            boxShadow: `0 0 ${p.size * 2}px rgba(168, 85, 247, ${p.opacity * 0.8})`,
            animation: `float ${p.animDuration} ease-in-out ${p.animDelay} infinite`,
          }}
        />
      ))}
    </div>
  );
}
