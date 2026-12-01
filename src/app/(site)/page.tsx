import { Hero } from "@/components/Hero";
import { About, Book, Community, Contact, Founder, Partner, Services, WhyEarly } from "@/components/Sections";

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Book />
      <Founder />
      <Services />
      <WhyEarly />
      <Partner />
      <Community />
      <Contact />
    </>
  );
}
