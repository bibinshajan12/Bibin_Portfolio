import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { Solutions } from "@/components/sections/Solutions";
import { Expertise } from "@/components/sections/Expertise";
import { CaseStudies } from "@/components/sections/CaseStudies";
import { WhyWorkWithMe } from "@/components/sections/WhyWorkWithMe";
import { Testimonials } from "@/components/sections/Testimonials";
import { Contact } from "@/components/sections/Contact";
import { Cinematic } from "@/components/ui/Cinematic";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <Cinematic>
          <About />
        </Cinematic>
        <Cinematic>
          <Services />
        </Cinematic>
        <Cinematic>
          <Solutions />
        </Cinematic>
        <Cinematic>
          <Expertise />
        </Cinematic>
        <Cinematic>
          <CaseStudies />
        </Cinematic>
        <Cinematic>
          <WhyWorkWithMe />
        </Cinematic>
        <Cinematic>
          <Testimonials />
        </Cinematic>
        <Cinematic>
          <Contact />
        </Cinematic>
      </main>
      <Footer />
    </>
  );
}
