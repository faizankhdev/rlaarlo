
import Carousel from "@/components/carousel/Carousel";
import IntroSection from "@/components/home/IntroSection";
import RallySection from "@/components/home/RallySection";
import DragonScaleSection from "@/components/home/DragonScaleSection";
import HongyanSection from "@/components/home/HongyanSection";
import FavoritesSection from "@/components/home/FavoritesSection";
import CategoryShowcase from "@/components/home/CategoryShowcase";
import ProductSlider from "@/components/home/ProductSlider";
import LearningSection from "@/components/home/LearningSection";
import SocialMediaSection from "../components/home/SocialMediaSection";
import NewsSection from "@/components/home/NewsSection";
import FixedSideWidgets from "@/components/home/common/FixedSideWidgets";

export default function Home() {
  return (
    <div className="bg-[#f7f7f7]">
      <main>
        <FixedSideWidgets/>
        <Carousel />
        <IntroSection />
        <RallySection />
        <DragonScaleSection />
        <HongyanSection />
        <FavoritesSection />
        <CategoryShowcase/>
        <ProductSlider/>
        <LearningSection/>
        <SocialMediaSection/>
        <NewsSection/>
      </main>
    </div>
  );
}
