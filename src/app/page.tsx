import { LandingAuthority, LandingHero, LandingPain } from "@/sections/landing";
import {
  LandingFit,
  LandingJoin,
  LandingReturns,
  LandingRevenue,
  LandingSteps,
} from "@/sections/landing_bento";

const LandingPage = () => (
  <main>
    <LandingHero />
    <LandingPain />
    <LandingAuthority />
    <div className="font-system">
      <LandingReturns />
      <LandingRevenue />
      <LandingSteps />
      <LandingFit />
      <LandingJoin />
    </div>
  </main>
);

export default LandingPage;
