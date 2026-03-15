import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Services from "@/components/Services";
import Process from "@/components/Process";
import ProjectsCarousel from "@/components/ProjectsCarousel";
import AboutUs from "@/components/AboutUs";
import Reviews from "@/components/Reviews";
import CTABanner from "@/components/CTABanner";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Home = () => {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Marquee />
      <Services />
      <Process />
      <ProjectsCarousel />
      <AboutUs />
      <Reviews />
      <CTABanner />
      <FAQ />
      <Contact />
      <Footer />
    </main>
  );
};

export default Home;
