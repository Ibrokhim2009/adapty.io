import Achievement from "@/components/sections/Achievement";
import CardInfo from "@/components/sections/CardInfo";
import CaseStudies from "@/components/sections/CaseStudies";
import Developers from "@/components/sections/Developers";
import Enterprice from "@/components/sections/Enterprice";
import Hero from "@/components/sections/Hero";
import IntegrateSection from "@/components/sections/IntegrationSection";
import Intro from "@/components/sections/Intro";
import SDKicon from "@/components/sections/SDKicon";
import Statistic from "@/components/sections/Statistic";
import React from "react";

function Home() {
  return (
    <div className="min-h-[900vh]">
      <Hero />
      <Intro />
      <Statistic />
      <IntegrateSection />
      <SDKicon />
      <CardInfo />
      <Developers />
      <Enterprice />
      <Achievement />
      <CaseStudies /> 
    </div>
  );
}

export default Home;
