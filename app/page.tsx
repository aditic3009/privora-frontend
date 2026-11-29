import { Navbar } from '../components/site/Navbar';
import { ScrollProgress } from '../components/site/ScrollProgress';
import { Hero } from '../components/sections/Hero';
import { Problem } from '../components/sections/Problem';
import { HowItWorks } from '../components/sections/HowItWorks';
import { Gateway } from '../components/sections/Gateway';
import { Capabilities } from '../components/sections/Capabilities';
import { Dashboard } from '../components/sections/Dashboard';
import { Trust } from '../components/sections/Trust';
import { FinalCTA } from '../components/sections/FinalCTA';

export default function Home() {
  return (
    <main className="relative min-h-screen bg-background text-foreground">
      <ScrollProgress />
      <Navbar />
      <Hero />
      <Problem />
      <HowItWorks />
      <Gateway />
      <Capabilities />
      <Dashboard />
      <Trust />
      <FinalCTA />
    </main>
  );
}
