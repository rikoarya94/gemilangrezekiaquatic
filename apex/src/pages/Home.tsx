import { useEffect } from "react";
import { Spotlight } from "../components/Spotlight";
import { Hero } from "../components/Hero";
import { Trust } from "../components/Trust";
import { FeaturedArchive } from "../components/FeaturedArchive";
import { Heritage } from "../components/Heritage";
import { Ecosystems } from "../components/Ecosystems";
import { Categories } from "../components/Categories";
import { Journal } from "../components/Journal";
import { Testimonials } from "../components/Testimonials";

export default function Home() {
  useEffect(() => {
    document.title = "Gemilang Rezeki Aquatic — Luxury Collector Vault 2026";
  }, []);

  return (
    <>
      <Spotlight />
      <Hero />
      <Trust />
      <FeaturedArchive />
      <Heritage />
      <Ecosystems />
      <Categories />
      <Journal />
      <Testimonials />
    </>
  );
}
