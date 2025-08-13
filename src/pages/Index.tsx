import Header from "@/components/Header";
import Hero from "@/components/Hero";
import CountdownTimer from "@/components/CountdownTimer";
import Services from "@/components/Services";
import VendorSection from "@/components/VendorSection";
import CitiesSection from "@/components/CitiesSection";
import ConnectSection from "@/components/ConnectSection";
import StatsSection from "@/components/StatsSection";
import WorkWithUsSection from "@/components/WorkWithUsSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <CountdownTimer />
      <Services />
      <VendorSection />
      <CitiesSection />
      <ConnectSection />
      <StatsSection />
      <WorkWithUsSection />
      <Footer />
    </div>
  );
};

export default Index;