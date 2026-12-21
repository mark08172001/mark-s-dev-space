import { motion } from 'framer-motion';

const EducationSection = () => {
  return (
    <section id="education" className="editorial-section">
      <div className="editorial-container">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="editorial-kicker mb-3">05 / Education</p>
            <h2 className="text-3xl md:text-4xl font-normal text-foreground">
              Academic Background
            </h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-8 border-t border-border pt-6 space-y-3"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-xl font-medium text-foreground">
                Bachelor of Science in Information Technology
              </h3>
              <span className="font-mono text-xs text-muted-foreground">2020 – 2024</span>
            </div>

            <p className="text-sm text-muted-foreground">
              Saint Louis University · Baguio City, Philippines
            </p>

            <p className="text-sm text-muted-foreground leading-relaxed pt-2">
              Completed a comprehensive curriculum covering software development, web technologies, database management, networking, and IT project management, with hands-on experience through academic projects and internship opportunities.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
