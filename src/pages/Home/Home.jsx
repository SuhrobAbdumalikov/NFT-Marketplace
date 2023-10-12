import HeroSection from "./sections/HeroSection";
import HowItWorks from "./sections/HowItWorks";
import BrowseCatigories from "./sections/BrowseCatigories";
import SubscribeWidgets from "./sections/SubscribeWidgets";
import TopArtists from "./sections/TopArtists";
import TrendingCollection from "./sections/TrendingCollection";
import DiscoverNFT from "./sections/DiscoverNFT";
import MagicMashroom from "./sections/MagicMashroom";

const Home = () => {
  return (
    <>
      <main>
        <HeroSection />
        <TrendingCollection />
        <TopArtists />
        <BrowseCatigories />
        <DiscoverNFT />
        <MagicMashroom />
        <HowItWorks />
        <SubscribeWidgets />
      </main>
    </>
  );
};

export default Home;
