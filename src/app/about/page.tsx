import AboutSection from '@/components/AboutSection';
import MissionVisionRoadmap from '@/components/MissionVisionRoadmap';

const AboutPage = () => {
  return (
    <div className="min-h-screen py-12 bg-palestine-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-palestine-black mb-4">About Pak Palestine Forum</h1>
          <div className="w-20 h-1 bg-palestine-red mx-auto"></div>
          <p className="mt-4 text-lg text-palestine-black/80 max-w-2xl mx-auto">
            Understanding our organization, mission, and commitment to Palestinian solidarity
          </p>
        </div>
        
        <AboutSection />
        <MissionVisionRoadmap />
      </div>
    </div>
  );
};

export default AboutPage;