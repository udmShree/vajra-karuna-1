import Header from "@/components/site/Header";
import Hero from "@/components/site/Hero";

import Programs from "@/components/site/Programs";
import About from "@/components/site/About";
import Snapshots from "@/components/site/Snapshots";
import Team from "@/components/site/Team";
import Testimonials from "@/components/site/Testimonials";
import Gallery from "@/components/site/Gallery";
import Blog from "@/components/site/Blog";
import CTA from "@/components/site/CTA";
import Footer from "@/components/site/Footer";
import StickyCTA from "@/components/site/StickyCTA";

const Index = () => (
  <div className="min-h-screen bg-background">
    <Header />
    <main>
      <Hero />
      <Programs />
      <About />
      <Snapshots />
      <Team />
      <Testimonials />
      <Gallery />
      <Blog />
      {/* <CTA /> */}
    </main>
    <Footer />
    <StickyCTA />
  </div>
);

export default Index;
