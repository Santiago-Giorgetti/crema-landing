import { Hero } from "@/components/Hero";
import { AboutUs } from "@/components/AboutUs";
import { Integrantes } from "@/components/Integrantes";
import { ProximasFechas } from "@/components/ProximasFechas";
import { Merchandising } from "@/components/Merchandising";

export default function Home() {
  return (
    <>
      <Hero />
      <AboutUs />
      <Integrantes />
      <ProximasFechas />
      <Merchandising />
    </>
  );
}
