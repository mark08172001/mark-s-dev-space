import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import GitHubContributions from './GitHubContributions';

const projects = [
  {
    number: '01',
    title: 'Cordillera Harvest Hub',
    category: 'Fullstack / Agri-Tech',
    description:
      'Agriculture-focused website for the Cordillera region. Built with modern web technologies featuring user-friendly UI and real-world use case for farmers and agricultural stakeholders.',
    link: 'https://cordillera-harvest-hub.vercel.app/',
    tags: ['Web Development', 'Agriculture', 'Modern UI'],
  },
  {
    number: '02',
    title: 'Soil Fertility Website',
    category: 'Information System',
    description:
      'Informational system focused on soil fertility with clean layout and functional design. Demonstrates frontend development skills and logical structuring capabilities.',
    link: 'https://soilfertility.vercel.app/',
    tags: ['Frontend', 'Information System', 'Clean Design'],
  },
  {
    number: '03',
    title: 'BGH Basic Website',
    category: 'Healthcare System',
    description:
      'A hospital management website with essential CRUD functionalities. Enables hospital staff to manage patient, admission, treatment, and other key records efficiently through intuitive user interfaces.',
    link: 'https://github.com/mark08172001/BGH-Basic-Website.git',
    tags: ['Hospital Management', 'CRUD', 'Web Development'],
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="editorial-section">
      <div className="editorial-container">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 mb-12">
          <div className="lg:col-span-4">
            <p className="editorial-kicker mb-3">03 / Selected Work</p>
            <h2 className="text-3xl md:text-4xl font-normal text-foreground">
              Featured Projects
            </h2>
          </div>
          <p className="lg:col-span-8 text-sm text-muted-foreground self-end">
            A selection of web applications, information systems, and AI-assisted tools built for real-world workflows.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <motion.a
              key={project.number}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
              className="group rounded-2xl border border-border bg-card p-6 md:p-7 flex flex-col justify-between gap-6 hover:border-foreground/40 transition-colors"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs font-mono text-muted-foreground">
                  <span>
                    {project.number} · {project.category}
                  </span>
                  <div className="flex items-center gap-2">
                    {project.ongoing && (
                      <span className="px-2 py-0.5 rounded-full border border-border bg-background text-[10px] text-foreground">
                        In Progress
                      </span>
                    )}
                    <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-foreground group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-medium text-foreground group-hover:underline decoration-border underline-offset-4">
                    {project.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mt-2">
                    {project.description}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-4 border-t border-border">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-0.5 rounded-full border border-border bg-background text-[11px] font-mono text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.a>
          ))}
        </div>

        <GitHubContributions />
      </div>
    </section>
  );
};

export default ProjectsSection;
