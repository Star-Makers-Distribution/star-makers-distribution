import Navbar from '@/components/starmakers/Navbar';
import Hero from '@/components/starmakers/Hero';
import PlatformOrbit from '@/components/starmakers/PlatformOrbit';
import ArtistMarquee from '@/components/starmakers/ArtistMarquee';
import LabelsMarquee from '@/components/starmakers/LabelsMarquee';
import SpotifyEmbeds from '@/components/starmakers/SpotifyEmbeds';
import Services from '@/components/starmakers/Services';
import MarketingServices from '@/components/starmakers/MarketingServices';
import FeatureExplorer from '@/components/starmakers/FeatureExplorer';
import GrowthDashboard from '@/components/starmakers/GrowthDashboard';
import PricingSection from '@/components/starmakers/PricingSection';
import DashboardPreview from '@/components/starmakers/DashboardPreview';
import AboutSection from '@/components/starmakers/AboutSection';
import StarMakersPublishing from '@/components/starmakers/StarMakersPublishing';
import FinalCTA from '@/components/starmakers/FinalCTA';
import StarCursor from '@/components/starmakers/StarCursor';
import LanguageTranslator from '@/components/starmakers/LanguageTranslator';

export default function Home() {
  return <main className="min-h-screen overflow-hidden bg-[#0A0A0A] text-white selection:bg-[#FFD400] selection:text-black">
    <StarCursor /><Navbar /><Hero /><PlatformOrbit /><ArtistMarquee /><SpotifyEmbeds /><LabelsMarquee /><Services /><MarketingServices /><FeatureExplorer /><GrowthDashboard /><PricingSection /><DashboardPreview /><StarMakersPublishing /><AboutSection /><FinalCTA /><LanguageTranslator />
  </main>;
}