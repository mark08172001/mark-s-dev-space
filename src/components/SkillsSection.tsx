import { motion } from 'framer-motion';

const skillCategories = [
  {
    title: 'Programming & Development',
    skills: ['C#', 'PHP', 'JavaScript', 'Java', 'HTML', 'CSS', 'Next.js', 'Tailwind CSS'],
  },
  {
    title: 'Software Testing',
    skills: [
      'Manual Testing',
      'Functional Testing',
      'Regression Testing',
      'Test Case Design',
      'Defect Tracking & Reporting',
      'Quality Assurance (QA)',
      'Quality Control (QC)',
      'User Acceptance Testing (UAT)',
    ],
  },
  {
    title: 'Methodologies',
    skills: [
      'Software Development Life Cycle (SDLC)',
      'Debugging & Troubleshooting',
      'System Integration Testing',
      'Agile Development',
    ],
  },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="editorial-section">
      <div className="editorial-container">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 mb-12">
          <div className="lg:col-span-4">
            <p className="editorial-kicker mb-3">04 / Capabilities</p>
            <h2 className="text-3xl md:text-4xl font-normal text-foreground">
              Technical Skills
            </h2>
          </div>
          <p className="lg:col-span-8 text-sm text-muted-foreground self-end">
            Core languages, frameworks, QA practices, and delivery methodologies.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="border-t border-border pt-6 space-y-4"
            >
              <h3 className="text-sm font-medium text-foreground">{category.title}</h3>
              <ul className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <li
                    key={skill}
                    className="px-2.5 py-1 rounded-md border border-border bg-card text-xs font-mono text-muted-foreground"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
