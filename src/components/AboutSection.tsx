import { motion } from 'framer-motion';

const highlights = [
  { value: '2+', label: 'Years Experience' },
  { value: '3', label: 'Featured Projects' },
  { value: 'BSIT', label: 'Saint Louis University' },
  { value: '5+', label: 'TESDA Certifications' },
];

const AboutSection = () => {
  return (
    <section id="about" className="editorial-section">
      <div className="editorial-container">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="editorial-kicker mb-3">01 / About</p>
            <h2 className="text-3xl md:text-4xl font-normal text-foreground">
              Engineering with precision &amp; quality in mind.
            </h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-8 space-y-8"
          >
            <div className="space-y-4 text-base text-muted-foreground leading-relaxed">
              <p>
                I am a <span className="text-foreground font-medium">BS Information Technology</span> graduate and currently a <span className="text-foreground font-medium">Project Development Officer I &amp; Full-Stack Developer</span> for the Rice Program, where I maintain and enhance digital information systems, databases, dashboards, and Acknowledgement Receipt (AR) liquidation monitoring tools.
              </p>
              <p>
                Previously, I worked at <span className="text-foreground font-medium">Forecasting and Planning Technologies, Inc.</span> as a Business Application Developer and QA/QC OJT, alongside freelance web development using Next.js and Tailwind CSS.
              </p>
              <p>
                I specialize in full-stack web development, information systems, data validation, and quality assurance—bridging clean user interfaces with dependable backend logic, database integrity, and thorough testing.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-border">
              {highlights.map((item) => (
                <div key={item.label} className="space-y-1">
                  <div className="font-serif-display text-3xl text-foreground">{item.value}</div>
                  <div className="text-xs text-muted-foreground">{item.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
