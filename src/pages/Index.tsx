import { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import ExperienceSection from '@/components/ExperienceSection';
import SkillsSection from '@/components/SkillsSection';
import ProjectsSection from '@/components/ProjectsSection';
import ScrollExpand from '@/components/ScrollExpand';
import ParticleRays from '@/components/ParticleRays';
import EditorialLoader from '@/components/EditorialLoader';
import EducationSection from '@/components/EducationSection';
import CertificationsSection from '@/components/CertificationsSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

const Index = () => {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const syncTheme = () => {
      setIsDark(document.documentElement.classList.contains('dark'));
    };
    syncTheme();

    const observer = new MutationObserver(syncTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col relative">
      <EditorialLoader />
      <div className="fixed inset-0 z-0 pointer-events-none">
        <ParticleRays
          color={isDark ? '#5b8def' : '#2b4c7e'}
          particleColor={isDark ? '#9bc0ff' : '#4a74b8'}
          intensity={isDark ? 0.72 : 0.6}
          angle={0}
          spread={1}
          particleCount={14000}
          sparkle={1}
          rippleStrength={0.85}
          intro={true}
          lightMode={!isDark}
        />
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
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
            startWidth={62}
            startHeight={70}
            useWindowScroll
          >
            <div className="max-w-2xl space-y-3 text-foreground">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                Baguio City · Project Development Officer I &amp; Full-Stack Dev
              </p>
              <h2 className="font-serif-display text-4xl sm:text-5xl md:text-6xl font-normal">
                Software built to stay dependable in the real world.
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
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
    </div>
  );
};

export default Index;
