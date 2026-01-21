import Hero from "../components/Hero/Hero";
import RsvpSection from "@/components/RsvpSection/RsvpSection";
import Explore from "@/components/Explore/Explore";
import FeaturedSpeakers from "@/components/FeaturedSpeakers/FeaturedSpeakers";
import BehindCurtain from "@/components/BehindCurtain/BehindCurtain";
import EventAgenda from "../components/EventAgenda/EventAgenda"
import Footer from "@/components/Footer/Footer";
export default function Home() {
  return (
    <main>
      <Hero />
      <RsvpSection/>
      <Explore/>
      <FeaturedSpeakers/>
      <BehindCurtain/>
      <EventAgenda/>
      <Footer/>
    </main>
  );
}
