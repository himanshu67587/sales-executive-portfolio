import { Button } from "@/components/ui/button";
import { ArrowRight, Target, TrendingUp } from "lucide-react";
import { motion } from "motion/react";

const profileImg = "/assets/generated/profile-avatar.dim_400x400.jpg";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center pt-24 pb-16 px-6 relative"
    >
      <div className="max-w-6xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Copy */}
          <div className="flex flex-col gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-xs text-muted-foreground tracking-widest uppercase border border-white/10">
                <span className="w-1.5 h-1.5 rounded-full gradient-bg" />
                Professional Personal Portfolio
              </span>
            </motion.div>

            <motion.h1
              className="font-display font-extrabold text-4xl md:text-5xl xl:text-6xl leading-tight text-foreground uppercase tracking-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              Driving Growth.
              <br />
              <span className="gradient-text">Executing</span>
              <br />
              Strategy.
            </motion.h1>

            <motion.p
              className="text-muted-foreground text-base md:text-lg leading-relaxed max-w-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Senior Sales Executive with 10+ years of experience driving
              enterprise revenue growth, building high-performance teams, and
              closing seven-figure deals across technology markets.
            </motion.p>

            <motion.div
              className="flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Button
                className="gradient-bg text-white font-semibold px-6 py-3 rounded-full shadow-glow hover:shadow-glow-lg transition-all duration-300 group"
                data-ocid="hero.primary_button"
              >
                View My Work
                <ArrowRight
                  size={16}
                  className="ml-2 group-hover:translate-x-1 transition-transform"
                />
              </Button>
              <Button
                variant="outline"
                className="border-white/15 bg-white/5 hover:bg-white/10 text-foreground rounded-full px-6 py-3"
                data-ocid="hero.secondary_button"
              >
                Contact Me
              </Button>
            </motion.div>

            {/* Stat cards */}
            <motion.div
              className="flex flex-wrap gap-4 mt-2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <div className="glass gradient-border px-6 py-5 rounded-2xl flex items-center gap-4 flex-1 min-w-[150px]">
                <div className="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center shadow-glow-blue">
                  <TrendingUp size={18} className="text-white" />
                </div>
                <div>
                  <div className="font-display font-extrabold text-2xl gradient-text">
                    +$45M
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Revenue Generated
                  </div>
                </div>
              </div>
              <div className="glass gradient-border px-6 py-5 rounded-2xl flex items-center gap-4 flex-1 min-w-[150px]">
                <div className="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center shadow-glow">
                  <Target size={18} className="text-white" />
                </div>
                <div>
                  <div className="font-display font-extrabold text-2xl gradient-text">
                    220%
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Target Achievement
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right: Profile image */}
          <motion.div
            className="flex justify-center lg:justify-end"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="relative">
              {/* Glow ring */}
              <div
                className="absolute inset-0 rounded-full animate-pulse-glow"
                style={{
                  background:
                    "radial-gradient(circle, rgba(168,85,247,0.3) 0%, transparent 70%)",
                  transform: "scale(1.15)",
                }}
              />
              <div
                className="relative w-72 h-72 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden animate-float"
                style={{
                  border: "2px solid rgba(168,85,247,0.4)",
                  boxShadow:
                    "0 0 60px rgba(168,85,247,0.3), 0 0 120px rgba(59,130,246,0.15)",
                }}
              >
                <img
                  src={profileImg}
                  alt="Alexander Reed — Senior Sales Executive"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Badge overlay */}
              <div
                className="absolute -bottom-4 -right-4 glass rounded-2xl px-4 py-3 text-center"
                style={{ border: "1px solid rgba(255,255,255,0.1)" }}
              >
                <div className="font-display font-bold text-xl gradient-text">
                  10+
                </div>
                <div className="text-xs text-muted-foreground">Years Exp.</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
