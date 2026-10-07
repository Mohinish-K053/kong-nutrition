import { Categories } from "@/components/home/categories";
import { EditorialSections } from "@/components/home/editorial-sections";
import { FeaturedProducts } from "@/components/home/featured-products";
import { Hero } from "@/components/home/hero";

export default function Home() {
  return (
    <main className="home-page overflow-hidden">
      <Hero />

      <Categories />

      <FeaturedProducts />

      <EditorialSections />
    </main>
  );
}