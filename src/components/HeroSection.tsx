import { ArrowRight, Github, Linkedin, Mail } from 'lucide-react';
import { motion, useMotionValue, useTransform } from 'framer-motion';

const HeroSection = () => {
  const dragX = useMotionValue(0);
  const dragY = useMotionValue(0);
  const badgeRotate = useTransform(dragX, [-160, 160], [-14, 14]);
  const strapPath = useTransform([dragX, dragY], ([x, y]: number[]) => {
    const startY = -140;
    const endX = 160 + x;
    const endY = Math.max(startY + 24, 48 + y);
    const ctrlX = 160 + x * 0.35;
    const ctrlY = (startY + endY) * 0.5;
    return `M 160 ${startY} Q ${ctrlX} ${ctrlY} ${endX} ${endY}`;
  });
  return (
    <section className="pt-16 pb-20 md:pt-24 md:pb-28">
      <div className="editorial-container">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left: Editorial Intro */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-8 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-card text-xs font-mono text-muted-foreground">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span>Project Development Officer I &amp; Full-Stack Developer</span>
            </div>

            <h1 className="text-5xl sm:text-6xl md:text-7xl font-normal leading-[1.02] text-foreground">
              Mark TJ T. Permison
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed font-light">
              Full Stack Developer &amp; QA Tester based in the Philippines, building reliable business applications, clean web interfaces, and well-tested software systems.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-border text-foreground text-sm font-medium hover:bg-muted transition-colors"
              >
                <span>Get in Touch</span>
              </a>
            </div>

            <div className="flex items-center gap-5 pt-3 text-sm text-muted-foreground">
              <a
                href="mailto:permisonmark17@gmail.com"
                className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>Email</span>
              </a>
              <a
                href="https://github.com/mark08172001"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <a
                href="https://www.linkedin.com/in/mark-tj-permison-130341316/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
            </div>
          </motion.div>

          {/* Right: Draggable Hanging Lanyard ID Badge (no photo) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-4 flex justify-center relative z-20"
          >
            <div className="relative w-full max-w-[320px] flex flex-col items-center pt-12">
              {/* Dynamic SVG Lanyard Strap (always centered & connected from top anchor to clasp) */}
              <svg
                className="absolute top-0 left-1/2 -translate-x-1/2 w-[320px] h-[48px] overflow-visible pointer-events-none z-0"
                viewBox="0 0 320 48"
                aria-hidden="true"
              >
                <motion.path
                  d={strapPath}
                  fill="none"
                  stroke="hsl(var(--border))"
                  strokeWidth={30}
                  strokeLinecap="butt"
                />
                <motion.path
                  d={strapPath}
                  fill="none"
                  stroke="hsl(var(--secondary))"
                  strokeWidth={28}
                  strokeLinecap="butt"
                />
                <motion.path
                  d={strapPath}
                  fill="none"
                  stroke="hsl(var(--border))"
                  strokeWidth={1}
                  strokeLinecap="butt"
                />
              </svg>

              {/* Draggable Clasp + ID Card */}
              <motion.div
                drag
                dragConstraints={{ top: 0, left: 0, right: 0, bottom: 0 }}
                dragElastic={0.45}
                dragTransition={{ bounceStiffness: 260, bounceDamping: 16 }}
                whileDrag={{ scale: 1.02 }}
                style={{ x: dragX, y: dragY, rotate: badgeRotate, transformOrigin: 'top center' }}
                className="w-full flex flex-col items-center cursor-grab active:cursor-grabbing select-none touch-none"
              >
                {/* Metal Clasp & Ring */}
                <div className="flex flex-col items-center -mt-px z-10 pointer-events-none">
                  <div className="w-9 h-2.5 rounded-sm border border-border bg-muted shadow-sm" />
                  <div className="w-4 h-3.5 rounded-b-md border-x border-b border-border bg-card -mt-0.5" />
                  <div className="w-2.5 h-2.5 rounded-full border-2 border-muted-foreground/60 bg-background -mt-1" />
                </div>

                {/* ID Card */}
                <div className="w-full rounded-2xl border border-border bg-card px-6 pt-3 pb-5 shadow-[0_14px_36px_-18px_rgba(0,0,0,0.22)] -mt-1.5 relative">
                  {/* Lanyard Punch Slot */}
                  <div className="w-11 h-2 rounded-full border border-border bg-background mx-auto mb-4" />

                  <div className="flex items-center justify-between pb-3 border-b border-border">
                    <span className="editorial-kicker">ID · MTJP-2026</span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-muted-foreground">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      ACTIVE
                    </span>
                  </div>

                  <div className="py-5 border-b border-border flex flex-col items-center text-center gap-1.5">
                    <img
                      src="/profile-avatar.jpg"
                      alt="Mark TJ T. Permison"
                      draggable={false}
                      className="w-20 h-20 rounded-full object-cover border border-border bg-background"
                    />
                    <p className="text-sm font-medium text-foreground mt-2">
                      Mark TJ T. Permison
                    </p>
                    <p className="font-mono text-[11px] text-muted-foreground">
                      PDO I &amp; Full-Stack Developer
                    </p>
                    <p className="font-mono text-[10px] text-muted-foreground/80">
                      BSIT · Saint Louis University
                    </p>
                  </div>

                  <dl className="py-4 space-y-2 text-xs border-b border-border">
                    <div className="flex items-center justify-between">
                      <dt className="text-muted-foreground">Experience</dt>
                      <dd className="font-mono text-foreground">2+ years</dd>
                    </div>
                    <div className="flex items-center justify-between">
                      <dt className="text-muted-foreground">Location</dt>
                      <dd className="font-mono text-foreground">Baguio City, PH</dd>
                    </div>
                    <div className="flex items-center justify-between">
                      <dt className="text-muted-foreground">Focus</dt>
                      <dd className="font-mono text-foreground">Web · Systems · QA</dd>
                    </div>
                  </dl>

                  {/* Minimalist Barcode */}
                  <div className="pt-4 flex flex-col items-center gap-1.5">
                    <div className="flex items-stretch justify-center gap-[2px] h-6 opacity-80">
                      {[2, 1, 3, 1, 2, 1, 1, 3, 2, 1, 2, 3, 1, 1, 2, 1, 3, 1, 2, 1, 2].map((w, i) => (
                        <span
                          key={i}
                          className="bg-foreground rounded-[0.5px]"
                          style={{ width: `${w}px` }}
                        />
                      ))}
                    </div>
                    <span className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground">
                      MTJP-2026-0917
                    </span>
                    <span className="font-mono text-[9px] text-muted-foreground/60 mt-0.5">
                      Drag badge
                    </span>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
