import { useEffect, useRef, useState } from "react";
import { useScrollAnimation } from "../hooks/useScrollAnimation";

const skills = [
  { name: "Strategic Sales Planning", pct: 95 },
  { name: "Enterprise Account Management", pct: 90 },
  { name: "Negotiation & Closing", pct: 95 },
  { name: "Team Leadership", pct: 85 },
  { name: "CRM & Sales Technology", pct: 92 },
  { name: "Forecasting & Analytics", pct: 88 },
];

export default function Skills() {
  const sectionRef = useScrollAnimation<HTMLElement>();
  const [animated, setAnimated] = useState(false);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const triggerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setAnimated(true);
          observerRef.current?.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    if (triggerRef.current) {
      observerRef.current.observe(triggerRef.current);
    }
    return () => observerRef.current?.disconnect();
  }, []);

  return (
    <section id="skills" ref={sectionRef} className="section-reveal py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-xs tracking-widest uppercase gradient-text font-semibold mb-2">
            Core Competencies
          </p>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-foreground">
            Skills & <span className="gradient-text">Expertise</span>
          </h2>
        </div>

        <div
          ref={triggerRef}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {skills.map((skill, i) => (
            <div
              key={skill.name}
              className="glass rounded-2xl p-6 flex flex-col gap-4 hover:shadow-glow transition-all duration-300"
              data-ocid={`skills.card.${i + 1}`}
            >
              <div className="flex items-center justify-between">
                <span className="font-semibold text-sm text-foreground">
                  {skill.name}
                </span>
                <span className="font-display font-bold text-lg gradient-text">
                  {skill.pct}%
                </span>
              </div>
              <div
                className="w-full h-2 rounded-full"
                style={{ background: "rgba(255,255,255,0.08)" }}
              >
                <div
                  className="progress-bar-fill"
                  style={{
                    width: animated ? `${skill.pct}%` : "0%",
                    transitionDelay: `${i * 100}ms`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
