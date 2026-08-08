import Navbar from '@/components/shared/Navbar';
import Footer from '@/components/shared/Footer';
import Hero from '@/components/public/Hero';
import TrustedBy from '@/components/public/TrustedBy';

import WhyChooseUs from '@/components/public/WhyChooseUs';
import HowItWorks from '@/components/public/HowItWorks';
import EmergencyBloodRequestCTA from '@/components/public/EmergencyBloodRequestCTA';
import FindNearbyDonors from '@/components/public/FindNearbyDonors';
import BloodCompatibilityGuide from '@/components/public/BloodCompatibilityGuide';
import Testimonials from '@/components/public/Testimonials';
import FAQ from '@/components/public/FAQ';
import FinalCTA from '@/components/public/FinalCTA';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />
      <main className="flex-1 w-full overflow-hidden">
        <Hero />
        <TrustedBy />

        <WhyChooseUs />
        <HowItWorks />
        <EmergencyBloodRequestCTA />
        <FindNearbyDonors />
        <BloodCompatibilityGuide />
        <Testimonials />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
