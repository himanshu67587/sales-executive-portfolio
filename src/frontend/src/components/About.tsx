import { Award, Briefcase, Globe, Users } from "lucide-react";
import { useScrollAnimation } from "../hooks/useScrollAnimation";

const highlights = [
  { icon: Briefcase, label: "10+ Years", desc: "Sales Leadership" },
  { icon: Award, label: "$45M+", desc: "Revenue Driven" },
  { icon: Users, label: "50+", desc: "Team Members Led" },
  { icon: Globe, label: "15+", desc: "Global Markets" },
];

export default function About() {
  const ref = useScrollAnimation<HTMLElement>();

  return (
    <section id="about" ref={ref} className="section-reveal py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Text */}
          <div className="flex flex-col gap-6">
            <div>
              <p className="text-xs tracking-widest uppercase gradient-text font-semibold mb-2">
                About Me
              </p>
              <h2 className="font-display font-bold text-3xl md:text-4xl text-foreground">
                Turning Vision Into
                <br />
                <span className="gradient-text">Measurable Results</span>
              </h2>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              I'm Alexander Reed, a Senior Sales Executive with over a decade of
              experience transforming ambitious sales targets into reality. My
              career has been defined by a relentless focus on building genuine
              client relationships, developing high-performing teams, and
              leveraging data-driven strategies to unlock revenue potential.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Having worked across technology, SaaS, and enterprise software
              verticals, I specialize in navigating complex sales cycles,
              negotiating enterprise contracts, and aligning sales operations
              with long-term business objectives. My approach combines strategic
              thinking with hands-on execution — from C-suite conversations to
              closing the deal.
            </p>
            <div className="flex flex-wrap gap-3 mt-2">
              {[
                "Strategic Planning",
                "Enterprise Sales",
                "Team Leadership",
                "CRM Systems",
                "Forecasting",
              ].map((tag) => (
                <span
                  key={tag}
                  className="px-4 py-1.5 rounded-full text-xs glass border border-white/10 text-muted-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Highlight cards */}
          <div className="grid grid-cols-2 gap-4">
            {highlights.map(({ icon: Icon, label, desc }) => (
              <div
                key={label}
                className="glass rounded-2xl p-6 flex flex-col gap-3 hover:shadow-glow transition-shadow duration-300"
              >
                <div className="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center shadow-glow-blue">
                  <Icon size={18} className="text-white" />
                </div>
                <div>
                  <div className="font-display font-bold text-2xl gradient-text">
                    {label}
                  </div>
                  <div className="text-xs text-muted-foreground mt-0.5">
                    {desc}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
