import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import ServicesSection from "./components/ServicesSection";
import PortfolioSection from "./components/PortfolioSection";
import EquipmentSection from "./components/EquipmentSection";
import WhyChooseSection from "./components/WhyChooseSection";
import EditingSoftwareSection from "./components/EditingSoftwareSection";
import TeamSection from "./components/TeamSection";
import CTASection from "./components/CTASection";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Navbar/>
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <PortfolioSection />
      <WhyChooseSection/>
      <EquipmentSection/>
      <EditingSoftwareSection/>
      <TeamSection/>
      <CTASection/>
      <Footer/>
    </>
  );
}

export default App;