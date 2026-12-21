import { motion } from 'framer-motion';

const certifications = [
  {
    title: 'Microsoft Azure AI Fundamentals',
    issuer: 'TESDA',
    description:
      'Foundational knowledge of machine learning and AI concepts and related Microsoft Azure services.',
  },
  {
    title: 'Microsoft Cybersecurity Fundamentals',
    issuer: 'TESDA',
    description:
      'Fundamental security, compliance, and identity concepts across cloud-based and related Microsoft services.',
  },
  {
    title: 'Networking & Server Setup',
    issuer: 'TESDA',
    description:
      'Configuring network infrastructure, server roles, IP routing, subnetting, and system security protocols.',
  },
  {
    title: 'CSS & Web Development',
    issuer: 'TESDA',
    description:
      'Responsive frontend development, CSS3 architecture, UI design standards, and semantic web layouts.',
  },
  {
    title: 'Computer Systems & Network Maintenance',
    issuer: 'TESDA',
    description:
      'Diagnostics, hardware troubleshooting, operating system deployment, and preventive maintenance.',
  },
];

const CertificationsSection = () => {
  return (
    <section id="certifications" className="editorial-section">
      <div className="editorial-container">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 mb-10">
          <div className="lg:col-span-4">
            <p className="editorial-kicker mb-3">06 / Credentials</p>
            <h2 className="text-3xl md:text-4xl font-normal text-foreground">
              Certifications
            </h2>
          </div>
          <p className="lg:col-span-8 text-sm text-muted-foreground self-end">
            Verified technical certifications issued through TESDA.
          </p>
        </div>

        <div className="divide-y divide-border border-t border-border">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.35, delay: index * 0.05 }}
              className="py-5 grid md:grid-cols-12 gap-3 md:gap-8 items-baseline"
            >
              <div className="md:col-span-5">
                <h3 className="text-sm font-medium text-foreground">{cert.title}</h3>
                <span className="font-mono text-xs text-muted-foreground">{cert.issuer}</span>
              </div>
              <p className="md:col-span-7 text-sm text-muted-foreground leading-relaxed">
                {cert.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CertificationsSection;
