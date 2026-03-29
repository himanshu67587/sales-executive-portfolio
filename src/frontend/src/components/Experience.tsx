import { useScrollAnimation } from "../hooks/useScrollAnimation";

const experiences = [
  {
    period: "2020 – Present",
    title: "Senior Sales Director",
    company: "TechCorp Inc.",
    side: "left",
    achievements: [
      "Led a 40-person enterprise sales team to 220% of annual quota",
      "Closed $28M in net-new ARR within the first 18 months",
      "Built and scaled the SDR program from 0 to 15 reps",
      "Implemented Salesforce CRM overhaul, reducing cycle time by 35%",
    ],
  },
  {
    period: "2016 – 2020",
    title: "Regional Sales Manager",
    company: "InnovateSolutions",
    side: "right",
    achievements: [
      "Managed $12M regional book of business across 8 states",
      "Grew regional revenue by 180% over 4 years",
      "Launched partner ecosystem adding $3.2M in co-sell pipeline",
      "Promoted twice within 36 months for consistent overperformance",
    ],
  },
  {
    period: "2013 – 2016",
    title: "Senior Account Executive",
    company: "DataBridge Corp.",
    side: "left",
    achievements: [
      "Top performer company-wide for 3 consecutive years",
      "Closed 4 of the top 10 largest deals in company history",
      "Mentored 6 junior AEs, 4 of whom were promoted",
    ],
  },
];

export default function Experience() {
  const ref = useScrollAnimation<HTMLElement>();

  return (
    <section id="experience" ref={ref} className="section-reveal py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-xs tracking-widest uppercase gradient-text font-semibold mb-2">
            Career Journey
          </p>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-foreground">
            Experience &amp; <span className="gradient-text">Achievements</span>
          </h2>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Center line */}
          <div
            className="absolute left-1/2 top-0 bottom-0 w-px hidden md:block"
            style={{
              background: "linear-gradient(180deg, #3B82F6, #A855F7, #EC4899)",
              transform: "translateX(-50%)",
            }}
          />

          <div className="flex flex-col gap-12">
            {experiences.map((exp, i) => (
              <div
                key={exp.title}
                className={`relative flex flex-col md:flex-row items-start md:items-center gap-6 ${
                  exp.side === "right" ? "md:flex-row-reverse" : ""
                }`}
                data-ocid={`experience.item.${i + 1}`}
              >
                {/* Card */}
                <div className="flex-1 glass rounded-2xl p-6 hover:shadow-glow transition-shadow duration-300">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                    <div>
                      <h3 className="font-display font-bold text-lg text-foreground">
                        {exp.title}
                      </h3>
                      <span className="gradient-text font-semibold text-sm">
                        {exp.company}
                      </span>
                    </div>
                    <span className="text-xs px-3 py-1.5 rounded-full glass border border-white/10 text-muted-foreground w-fit">
                      {exp.period}
                    </span>
                  </div>
                  <ul className="flex flex-col gap-2">
                    {exp.achievements.map((a) => (
                      <li
                        key={a}
                        className="flex items-start gap-2 text-sm text-muted-foreground"
                      >
                        <span
                          className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"
                          style={{ background: "#A855F7" }}
                        />
                        {a}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Timeline node */}
                <div
                  className="hidden md:flex w-5 h-5 rounded-full gradient-bg shadow-glow shrink-0 z-10"
                  style={{ boxShadow: "0 0 16px rgba(168,85,247,0.7)" }}
                />

                {/* Spacer for alternating side */}
                <div className="flex-1 hidden md:block" />
              </div>
            ))}
          </div>
        </div>

        {/* Key Achievements */}
        <div className="mt-20">
          <div className="text-center mb-10">
            <h3 className="font-display font-bold text-2xl md:text-3xl text-foreground">
              Key <span className="gradient-text">Achievements</span>
            </h3>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {[
              {
                title: "President's Club — 5x",
                desc: "Awarded President's Club recognition five consecutive years for exceeding quota by 40%+ annually.",
                stat: "5×",
              },
              {
                title: "$45M Revenue Pipeline",
                desc: "Built and closed the largest enterprise pipeline in company history, spanning Fortune 500 clients.",
                stat: "$45M",
              },
              {
                title: "Team Scale & Growth",
                desc: "Grew the enterprise sales team from 12 to 50 reps while maintaining top-tier performance metrics.",
                stat: "50+",
              },
            ].map((item, i) => (
              <div
                key={item.title}
                className="glass rounded-2xl p-6 flex flex-col gap-4 hover:shadow-glow transition-shadow duration-300"
                data-ocid={`achievement.card.${i + 1}`}
              >
                <div className="font-display font-extrabold text-4xl gradient-text">
                  {item.stat}
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">
                    {item.title}
                  </h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
