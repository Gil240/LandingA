import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { EarningsCalculator } from "./components/EarningsCalculator";
import { ValuePropositionSection } from "./components/ValuePropositionSection";
import { RoleCardsSection } from "./components/RoleCardsSection";
import { RequirementsSection } from "./components/RequirementsSection";
import { InfoBlocks } from "./components/InfoBlocks";
import { AppDownloadSection } from "./components/AppDownloadSection";
import { Footer } from "./components/Footer";


export default function App() {
  return (
    <div className="relative bg-white min-h-screen w-[1440px] mx-auto">
      <Header />
      <HeroSection />
      <EarningsCalculator />
      <ValuePropositionSection />
      <RoleCardsSection />
      <RequirementsSection />
      <InfoBlocks />
      <AppDownloadSection />
      <Footer />
    </div>
  );
}
