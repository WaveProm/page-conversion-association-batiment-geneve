import {
  LandingAuthority,
  LandingBenefits,
  LandingFinal,
  LandingHero,
  LandingPain,
  LandingPlan,
} from "@/sections/landing";

const LandingPage = () => (
  <main>
    <LandingHero />
    <LandingPain />
    <LandingAuthority />
    <LandingBenefits />
    <LandingPlan />
    <LandingFinal />
  </main>
);

export default LandingPage;
