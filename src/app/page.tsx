import Hero from "@/components/Hero";
import PropertyQuiz from "@/components/PropertyQuiz";
import FeaturedListings from "@/components/FeaturedListings";
import MortgageCalculator from "@/components/MortgageCalculator";
import Services from "@/components/Services";
import NeighbourhoodGuide from "@/components/NeighbourhoodGuide";
import AgentProfile from "@/components/AgentProfile";
import Testimonials from "@/components/Testimonials";
import ConsultationBooking from "@/components/ConsultationBooking";
import Chatbot from "@/components/Chatbot";
import WhatsAppButton from "@/components/WhatsAppButton";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <PropertyQuiz />
      <FeaturedListings />
      <MortgageCalculator />
      <Services />
      <NeighbourhoodGuide />
      <AgentProfile />
      <Testimonials />
      <ConsultationBooking />
      <Footer />
      <Chatbot />
      <WhatsAppButton />
    </main>
  );
}
