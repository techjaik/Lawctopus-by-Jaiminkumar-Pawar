import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import TrustBar from "@/components/sections/TrustBar";
import WhyCourse from "@/components/sections/WhyCourse";
import CourseJourney from "@/components/sections/CourseJourney";
import WhatYouLearn from "@/components/sections/WhatYouLearn";
import Assignments from "@/components/sections/Assignments";
import Faculty from "@/components/sections/Faculty";
import CareerSupport from "@/components/sections/CareerSupport";
import AISection from "@/components/sections/AISection";
import Testimonials from "@/components/sections/Testimonials";
import Pricing from "@/components/sections/Pricing";
import FAQ from "@/components/sections/FAQ";
import FinalCTA from "@/components/sections/FinalCTA";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <TrustBar />
        <WhyCourse />
        <CourseJourney />
        <WhatYouLearn />
        <Assignments />
        <Faculty />
        <CareerSupport />
        <AISection />
        <Testimonials />
        <Pricing />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
export const dynamic = "force-static";
