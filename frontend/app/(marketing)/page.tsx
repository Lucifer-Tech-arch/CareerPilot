import dynamic from "next/dynamic";
import Hero from "@/components/Hero";
import JobSearch from "@/components/JobSearch";

const StepsSection = dynamic(() => import("@/components/StepsSection"));
const DualExperience = dynamic(() => import("@/components/DualExperience"));
const AIFeatures = dynamic(() => import("@/components/AIFeatures"));
const FAQSection = dynamic(() => import("@/components/FAQSection"));

const Home = () => {
  return (
    <>
      <Hero />
      <JobSearch />
      <StepsSection />
      <DualExperience />
      <AIFeatures />
      <FAQSection />
    </>
  );
};

export default Home
