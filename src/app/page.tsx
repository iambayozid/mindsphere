import React from "react";

import { HeroSection } from "@/components/hero-section";
import { LogoMarquee } from "@/components/logo-marquee";
import Navbar from "@/components/navbar";
import { Newsletter } from "@/components/news-letter";
import { MarqueeBox } from "@/components/marquee";
import { Footer } from "@/components/footer";
import Companies from "@/components/Companies";

function Page() {
  return (
    <>
      <div className="w-full max-w-4xl mx-auto p-4 space-y-6">
        <Navbar />
        <HeroSection />
        <MarqueeBox />
        <Companies/>
        <Newsletter />
      </div>
      <Footer />
    </>
  );
}

export default Page;
