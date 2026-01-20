import { Helmet } from 'react-helmet';
import { Navigation } from '@/components/AlertKore/Navigation';
import { Footer } from '@/components/AlertKore/Footer';
import { MeshBackground } from '@/components/AlertKore/MeshBackground';
import { CustomCursor } from '@/components/AlertKore/CustomCursor';
import { GlobeSection } from '@/components/AlertKore/GlobeSection';

const Coverage = () => {
  return (
    <>
      <Helmet>
        <title>Coverage | AlertKore™</title>
        <meta 
          name="description" 
          content="Global environmental monitoring coverage. 195+ countries with real-time data from millions of sensors worldwide." 
        />
      </Helmet>

      <CustomCursor />
      <div className="grain-overlay" />
      <MeshBackground />
      <Navigation />

      <main className="relative z-10 pt-24">
        <GlobeSection />
      </main>

      <Footer />
    </>
  );
};

export default Coverage;
