import { motion } from 'framer-motion';

const experiences = [
  {
    title: 'Project Development Officer I & Full-Stack Developer',
    company: 'Rice Program',
    location: 'Baguio City, Philippines',
    type: 'Current',
    period: '09/2026 – Present',
    responsibilities: [
      'Maintain and continuously enhance digital information systems, databases, dashboards, and monitoring tools for the Rice Program to support the efficient management, tracking, analysis, and reporting of interventions, liquidation status, beneficiary information, accomplishments, and other program implementation data',
      'Lead the monitoring and consolidation of all Acknowledgement Receipt (AR) liquidation activities for Rice Program interventions, regardless of implementation modality (e.g., IMC, procurement, and other delivery schemes), by maintaining an updated monitoring system, tracking liquidation status, and coordinating with concerned offices, suppliers, implementing units, and other stakeholders to ensure timely submission and completion of documentary requirements',
      'Review, validate, and evaluate the completeness, accuracy, and compliance of accomplished seed, soil ameliorant, inorganic fertilizer, and biofertilizer distribution documents, and encode validated data into the liquidation database for monitoring and reporting',
      'Retrieve, verify, and encode prior year Acknowledgement Receipts (ARs) for interventions, certified seeds, inorganic fertilizers, and other Rice Program interventions into the official database to support liquidation, monitoring, and report generation',
      'Conduct cross-matching and validation of retrieved Acknowledgement Receipts against beneficiary masterlists, caravan distribution records, and other relevant databases to ensure the accuracy, authenticity, and eligibility of beneficiaries, and identify discrepancies for appropriate validation and corrective action',
    ],
  },
  {
    title: 'Freelance Web Developer',
    company: 'Self-employed',
    location: 'Baguio City, Philippines',
    type: 'Freelance',
    period: '07/2025 – Present',
    responsibilities: [
      'Developed and deployed web applications using Next.js and Tailwind CSS',
      'Leveraged AI tools to streamline development and improve code quality',
      'Conducted QA testing, debugging, and performance optimization',
      'Built dashboards, reporting modules, and Excel/CSV export functionality',
      'Managed projects from requirements gathering to deployment',
    ],
  },
  {
    title: 'Business Application Developer',
    company: 'Forecasting and Planning Technologies Inc.',
    location: 'Makati City, Philippines',
    type: 'Full-time',
    period: '11/2024 – 07/2025',
    responsibilities: [
      'Developed and maintained business applications, SQL Server stored procedures, and user interface components',
      'Participated in software analysis, design, development, and implementation of system enhancements',
      'Created and executed manual test cases, performing functional, regression, and UI testing',
      'Identified, documented, and tracked software defects, ensuring timely resolution before deployment',
      'Collaborated with developers and business analysts on system integration, data migration, and technical requirements',
      'Supported QA/QC activities, database management, troubleshooting, and pre-deployment validation',
    ],
  },
];

const ExperienceSection = () => {
  return (
    <section id="experience" className="editorial-section">
      <div className="editorial-container">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 mb-12">
          <div className="lg:col-span-4">
            <p className="editorial-kicker mb-3">02 / Experience</p>
            <h2 className="text-3xl md:text-4xl font-normal text-foreground">
              Work History
            </h2>
          </div>
          <p className="lg:col-span-8 text-sm text-muted-foreground self-end">
            Hands-on roles spanning full-stack web development, enterprise business applications, and QA/QC testing.
          </p>
        </div>

        <div className="divide-y divide-border border-t border-border">
          {experiences.map((exp, index) => (
            <motion.article
              key={exp.title + exp.period}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="py-10 grid lg:grid-cols-12 gap-6 lg:gap-12"
            >
              <div className="lg:col-span-4 space-y-1.5">
                <div className="font-mono text-xs text-foreground">{exp.period}</div>
                <div className="text-xs text-muted-foreground">
                  {exp.type} · {exp.location}
                </div>
              </div>

              <div className="lg:col-span-8 space-y-4">
                <div>
                  <h3 className="text-xl font-medium text-foreground">{exp.title}</h3>
                  <p className="text-sm text-muted-foreground mt-0.5">{exp.company}</p>
                </div>

                <ul className="space-y-2 text-sm text-muted-foreground leading-relaxed">
                  {exp.responsibilities.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2 w-1 h-1 rounded-full bg-muted-foreground/60 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
