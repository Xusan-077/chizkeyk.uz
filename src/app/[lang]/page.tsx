import { Hero } from "@/components/home/Hero";
import { Catalog } from "@/components/home/Catalog";
import { TrustStrip } from "@/components/home/TrustStrip";
import { Bestsellers } from "@/components/home/Bestsellers";
import { CustomCakePromo } from "@/components/home/CustomCakePromo";
import { CoffeeBar } from "@/components/home/CoffeeBar";
import { Reviews } from "@/components/home/Reviews";
import { InstagramGrid } from "@/components/home/InstagramGrid";
import { Location } from "@/components/home/Location";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Catalog />
      <TrustStrip />
      <Bestsellers />
      <CustomCakePromo />
      <CoffeeBar />
      <Reviews />
      <InstagramGrid />
      <Location />
    </>
  );
}
