import Hero from "@/components/Hero";
import ServiceRows from "@/components/ServiceRows";
import SelectedWork from "@/components/SelectedWork";
import Process from "@/components/Process";
import Faq from "@/components/Faq";
import CTA from "@/components/CTA";

export default function Home() {
  return (
    <>
      <Hero />
      <ServiceRows />
      <SelectedWork />
      <Process />
      <Faq />
      <CTA />
    </>
  );
}
