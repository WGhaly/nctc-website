'use client'

import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import OTCNetwork from "@/components/OTCNetwork";
import InnovationClusters from "@/components/InnovationClusters";
import DigitalPlatform from "@/components/DigitalPlatform";
import HowItWorks from "@/components/HowItWorks";
import Stats from "@/components/Stats";
import GetInvolved from "@/components/GetInvolved";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <AboutSection />
      <OTCNetwork />
      <InnovationClusters />
      <DigitalPlatform />
      <HowItWorks />
      <Stats />
      <GetInvolved />
      <Footer />
    </main>
  );
}
