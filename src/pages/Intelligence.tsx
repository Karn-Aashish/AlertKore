import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Navigation } from '@/components/AlertKore/Navigation';
import { Footer } from '@/components/AlertKore/Footer';
import { MeshBackground } from '@/components/AlertKore/MeshBackground';
import { CustomCursor } from '@/components/AlertKore/CustomCursor';
import { LiveWeatherWidget } from '@/components/AlertKore/LiveWeatherWidget';

const Intelligence = () => {
  return (
    <>
      <Helmet>
        <title>Intelligence | AlertKore™</title>
        <meta 
          name="description" 
          content="Real-time environmental intelligence dashboard. Monitor weather, air quality, UV index, and receive AI-powered insights." 
        />
      </Helmet>

      <CustomCursor />
      <div className="grain-overlay" />
      <MeshBackground />
      <Navigation />

      <main className="relative z-10 pt-24">
        <LiveWeatherWidget />
      </main>

      <Footer />
    </>
  );
};

export default Intelligence;
