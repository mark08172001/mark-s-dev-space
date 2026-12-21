import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import ExperienceSection from '@/components/ExperienceSection';
import SkillsSection from '@/components/SkillsSection';
import ProjectsSection from '@/components/ProjectsSection';
import ScrollExpand from '@/components/ScrollExpand';
import EducationSection from '@/components/EducationSection';
import CertificationsSection from '@/components/CertificationsSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <ScrollExpand
          src="/showcase.jpg"
          alt="Full-stack software and structured data architecture showcase"
          title="Mark TJ Permison"
          scrollHint="Scroll to expand"
          useWindowScroll
        >
          <div className="max-w-2xl space-y-3 text-white">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/75">
              Baguio City · Project Development Officer I &amp; Full-Stack Dev
            </p>
            <h2 className="font-serif-display text-4xl sm:text-5xl md:text-6xl font-normal">
              Software built to stay dependable in the real world.
            </h2>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed">
              Bridging full-stack development, data validation, and QA/QC discipline—turning complex program workflows into clean, reliable systems.
            </p>
          </div>
        </ScrollExpand>
        <ProjectsSection />
        <SkillsSection />
        <EducationSection />
        <CertificationsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
