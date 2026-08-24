import Navbar from '@/components/starmakers/Navbar';
import Hero from '@/components/starmakers/Hero';
import PlatformOrbit from '@/components/starmakers/PlatformOrbit';
import Services from '@/components/starmakers/Services';
import FeatureExplorer from '@/components/starmakers/FeatureExplorer';
import GrowthDashboard from '@/components/starmakers/GrowthDashboard';
import Artists from '@/components/starmakers/Artists';
import FinalCTA from '@/components/starmakers/FinalCTA';
import StarCursor from '@/components/starmakers/StarCursor';

export default function Home() {
  return <main className="min-h-screen overflow-hidden bg-[#FFD400] text-black selection:bg-black selection:text-[#FFD400]">
    <StarCursor /><Navbar /><Hero /><PlatformOrbit /><Services /><FeatureExplorer /><GrowthDashboard /><Artists /><FinalCTA />
  </main>;
}