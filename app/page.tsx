import Navbar from "../components/layout/Navbar";
import Hero from "../components/sections/Hero";
import Stats from "../components/sections/Stats";
import Features from "../components/sections/Features";
import Courses from "../components/sections/Courses";
import Methodology from "../components/sections/Methodology";
import Testimonials from "../components/sections/Testimonials";
import Footer from "../components/layout/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Stats />
      <Features />
      <Courses />
      <Methodology />
      <Testimonials />
      <Footer />
      
    </main>
  );
}