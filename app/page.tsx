import { Hero } from "./components/hero/Hero";
import Projects from "./page/Projects";
import { AboutSection } from "./components/AboutSection";
import { BrandsSection } from "./components/BrandsSection";
import { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next"
export const metadata: Metadata = {
  title: "Home",
  description: "Mohamed Khalil Jammazi is a Full-Stack Engineer building high-traffic telecom portals, digital banking platforms, micro-frontends, and AI/RAG applications.",
  openGraph: {
    title: "Mohamed Khalil Jammazi | Full-Stack Engineer",
    description: "Case studies across telecom, banking, retail, embedded analytics, and AI/RAG platforms.",
  },
};

export default function Home() {
  return (
    <main> 
      <Hero />
      <AboutSection />
      <section className="min-h-screen flex items-center justify-center">
        <Projects />
      </section>
      <BrandsSection />
      <Analytics />
    </main>

  );
}
