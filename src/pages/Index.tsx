import { useState } from 'react';
import { Preloader } from '@/components/AlertKore/Preloader';
import { CustomCursor } from '@/components/AlertKore/CustomCursor';
import { MeshBackground } from '@/components/AlertKore/MeshBackground';
import { Navigation } from '@/components/AlertKore/Navigation';
import { HeroSection } from '@/components/AlertKore/HeroSection';
import { FeaturesSection } from '@/components/AlertKore/FeaturesSection';
import { DashboardPreview } from '@/components/AlertKore/DashboardPreview';
import { GlobeSection } from '@/components/AlertKore/GlobeSection';
import { CTASection } from '@/components/AlertKore/CTASection';
import { Footer } from '@/components/AlertKore/Footer';
import { SmoothScroll } from '@/components/AlertKore/SmoothScroll';
import { Helmet } from 'react-helmet';

const Index = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <>
      <Helmet>
        <title>AlertKore™ | Environmental Intelligence Platform</title>
        <meta 
          name="description" 
          content="Real-time climate intelligence, personalized risk assessment, and AI-driven environmental guidance. Premium environmental intelligence as a service for enterprises and individuals." 
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="canonical" href="https://alertkore.com" />
      </Helmet>

      {/* Preloader */}
      <Preloader onComplete={() => setIsLoaded(true)} />

      {isLoaded && (
        <SmoothScroll>
          {/* Custom cursor */}
          <CustomCursor />

          {/* Grain overlay */}
          <div className="grain-overlay" />

          {/* Mesh background */}
          <MeshBackground />

          {/* Navigation */}
          <Navigation />

          {/* Main content */}
          <main className="relative z-10">
            <HeroSection />
            <FeaturesSection />
            <DashboardPreview />
            <GlobeSection />
            <CTASection />
          </main>

          {/* Footer */}
          <Footer />
        </SmoothScroll>
      )}
    </>
  );
};

export default Index;
