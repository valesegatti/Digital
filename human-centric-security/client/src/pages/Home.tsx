/*
 * Home — Minimalist Modern
 * Clean single-page layout with elegant transitions
 * White/light backgrounds, strategic color accents
 */
import GridBackground from "@/components/GridBackground";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import UVP from "@/components/UVP";
import Services from "@/components/Services";
import HashtagRow from "@/components/HashtagRow";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import Divider from "@/components/Divider";

export default function Home() {
  return (
    <div style={{ background: "white", minHeight: "100vh", overflowX: "hidden" }}>
      <GridBackground />
      <Nav />
      <Hero />
      <Divider />
      <About />
      <Divider />
      <UVP />
      <Divider />
      <Services />
      <Divider />
      <HashtagRow />
      <Divider />
      <CTA />
      <Footer />
    </div>
  );
}
