//==========>> files
import HeroSection from "./sections/HeroSection";
import HowItWorks from "./sections/HowItWorks";
import BrowseCatigories from "./sections/BrowseCatigories";
import SubscribeWidgets from "./sections/SubscribeWidgets";
import TopArtists from "./sections/TopArtists";
import TrendingCollection from "./sections/TrendingCollection";
import DiscoverNFT from "./sections/DiscoverNFT";

//========>> ui components
// import PrimaryBtn from "../../components/ui/Buttons/PrimaryBtn";
// import SecondaryBtn from "../../components/ui/Buttons/SecondaryBtn";
// import TertiaryBtn from "../../components/ui/Buttons/TertiaryBtn";
// import SectionTitle from "../../components/ui/Titles/SectionTitle";
// import DescriptionTitle from "../../components/ui/Titles/DescriptionTitle";
// import MainInput from "../../components/ui/Inputs/mainInput";

//========>> images
// import rocketLaunch from "../../images/SVG/RocketLaunch.svg";
// import rocketLaunchOutline from "../../images/SVG/RocketLaunchOutline.svg";
// import emailIcon from "../../images/SVG/emailIcon.svg";

const Home = () => {
  return (
    <>
      <main>
        <HeroSection />
        <TrendingCollection />
        <TopArtists />
        <BrowseCatigories />
        <DiscoverNFT />
        <HowItWorks />
        <SubscribeWidgets />
      </main>
    </>
  );
};

export default Home;
