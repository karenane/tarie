import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import UserGroupSection from "@/components/UserGroupSection";
import FeaturesSection from "@/components/FeaturesSection";
import FAQSection from "@/components/FAQSection";
import WaitlistSection from "@/components/WaitlistSection";
import DataProtectionBanner from "@/components/DataProtectionBanner";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <UserGroupSection />
      <FeaturesSection />
      <WaitlistSection />
      <DataProtectionBanner />
      <FAQSection />
      <Footer />
    </div>
  );
};

export default Index;
