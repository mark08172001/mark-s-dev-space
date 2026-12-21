import { ArrowUpRight, Download, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { motion } from 'framer-motion';

const contactLinks = [
  {
    label: 'Email',
    value: 'permisonmark17@gmail.com',
    href: 'mailto:permisonmark17@gmail.com',
    icon: Mail,
  },
  {
    label: 'Mobile',
    value: '+63 966 081 6499',
    href: 'tel:09660816499',
    icon: Phone,
  },
  {
    label: 'GitHub',
    value: 'github.com/mark08172001',
    href: 'https://github.com/mark08172001',
    icon: Github,
    external: true,
  },
  {
    label: 'LinkedIn',
    value: 'Mark TJ Permison',
    href: 'https://www.linkedin.com/in/mark-tj-permison-130341316/',
    icon: Linkedin,
    external: true,
  },
];

const ContactSection = () => {
  return (
    <section id="contact" className="editorial-section">
      <div className="editorial-container">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-5 space-y-4">
            <p className="editorial-kicker">07 / Contact</p>
            <h2 className="text-4xl md:text-5xl font-normal text-foreground leading-tight">
              Let&apos;s work together.
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Open to Full Stack Developer, Business Application Developer, and QA/QC opportunities. Reach out directly via email or connect below.
            </p>
            <div className="pt-2">
              <a
                href="/Resume_Permison_Mark_TJ.pdf"
                download
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity"
              >
                <Download className="w-4 h-4" />
                <span>Download Resume</span>
              </a>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-7 divide-y divide-border border-t border-border"
          >
            {contactLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                className="group py-4 flex items-center justify-between gap-4 hover:px-2 transition-all"
              >
                <div className="flex items-center gap-3">
                  <item.icon className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />
                  <span className="font-mono text-xs text-muted-foreground w-20">{item.label}</span>
                  <span className="text-sm text-foreground">{item.value}</span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />
              </a>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
