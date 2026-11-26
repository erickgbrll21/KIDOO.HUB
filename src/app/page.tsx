import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { VideoShowcase } from "@/components/VideoShowcase";
import { WhyHub } from "@/components/WhyHub";
import { About } from "@/components/About";
import { FinalCta } from "@/components/FinalCta";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <VideoShowcase />
        <WhyHub />
        <About />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
