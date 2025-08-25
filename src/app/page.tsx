import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import HowItWorksSection from '@/components/HowItWorksSection';
import TechPartnersSection from '@/components/TechPartnersSection';
import BenefitsSection from '@/components/BenefitsSection';
import SocialProofSection from '@/components/SocialProofSection';
import WhyDifferentSection from '@/components/WhyDifferentSection';
import BankrollSimulatorSection from '@/components/BankrollSimulatorSection';
import PricingSection from '@/components/PricingSection';
import GuaranteeSection from '@/components/GuaranteeSection';
import FAQSection from '@/components/FAQSection';
import FinalCTASection from '@/components/FinalCTASection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-teal-400/20"></div>
      
      <Header />
      <HeroSection />
      <HowItWorksSection />
      <TechPartnersSection />
      <BenefitsSection />
      <SocialProofSection />
      <WhyDifferentSection />
      <BankrollSimulatorSection />
      <PricingSection />
      <GuaranteeSection />
      <FAQSection />
      <FinalCTASection />
      <Footer />
    </div>
  );
}
