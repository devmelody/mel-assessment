import Container from "@/app/Components/Container";
import Hero from "./components/Hero";
import EstimateEarnings from "./components/EstimateEarnings";
import ValueCards from "./components/ValueCards";
import WhyHostWithNairaBNB from "./components/WhyHostWithNairaBNB";
import HowToGetStarted from "./components/HowToGetStarted";
import HostRequirements from "./components/HostRequirements";
import HostSuccessStories from "./components/HostSuccessStories";
import BecomeHostMove from "./components/BecomeHostMove";
import HostFaq from "./components/HostFaq";

const page = () => {
  return (
    <main className="py-14 bg-surface-light min-h-screen">
      <Container>
        <Hero />
        <EstimateEarnings />
        <ValueCards />
        <WhyHostWithNairaBNB />
        <HowToGetStarted />
        <HostRequirements />
        <HostSuccessStories />
        <BecomeHostMove />
        <HostFaq />
      </Container>
    </main>
  );
};

export default page;
