import CareerJourney from "./CareerJourney";
import CareerStrip from "./CareerStrip";
import Features from "./Features";
import Footer from "./Footer";
import Guide from "./Guide";
import Navbar from "./Header";
import Hero from "./Hero";
import Testimonials from "./Testimonials";

export default function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <CareerStrip />
      <Guide />
      <Features />
      <Testimonials />
      <CareerJourney />
      <Footer />
    </div>
  );
}
