import AboutSection from "@/components/about/AboutSection";
import JoinCommunity from "@/components/about/JoinCommunity";
import OurValues from "@/components/about/OurValues";
import WhatWeDo from "@/components/about/WhatWeDo";
import WhyChooseUs from "@/components/about/WhyChooseUs";
import { Metadata } from "next";


export const metadata: Metadata = {
  title: "About",
  description: "Learn more about Career Advance platform",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background">
      <AboutSection />
      <WhatWeDo />
      <OurValues />
      <WhyChooseUs />
      <JoinCommunity />
    </main>
  );
}