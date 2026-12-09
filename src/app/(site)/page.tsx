import { Hero } from "@/components/Hero";
import { About, Book, Community, Contact, Founder, Partner, Penwise, Services, WhyEarly } from "@/components/Sections";

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Book />
      <Partner />
      <Penwise />
      <Founder />
      <Services />
      <WhyEarly />
      <Community />
      <Contact />
    </>
  );
}
