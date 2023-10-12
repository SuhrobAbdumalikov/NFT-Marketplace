import { Link } from "react-router-dom";
import { discoverNFTSCardData } from "../__mock__/homeData";
import SecondaryBtn from "../../../components/ui/Buttons/SecondaryBtn";
import DescriptionTitle from "../../../components/ui/Titles/DescriptionTitle";
import SectionTitle from "../../../components/ui/Titles/SectionTitle";
import DiscoverCards from "../../../components/ui/DiscoverCards/DiscoverCards";

import eyeIcon from "../../../images/SVG/eyeIcon.svg";

import "../../../styles/Home/discoverNFts.css";

const DiscoverNFT = () => {
  return (
    <div className="discoverNFTSection">
      <div className="container">
        <div className="discoverTopTexts">
          <div className="leftTitles">
            <SectionTitle sectionTitle={"Discover More NFTs"} />
            <DescriptionTitle description={"Explore new trending NFTs"} />
          </div>
          <Link to={"MarketPlace"}>
            <SecondaryBtn title={"See All"} type={"outline"} image={eyeIcon} />
          </Link>
        </div>
        <div className="discoverBottomCards">
          {discoverNFTSCardData.map(
            ({ id, mainImage, avatarImg, avatarTitle, cardTitle }) => {
              return (
                <Link to={"NFTPages"} key={id}>
                  <DiscoverCards
                    mainImg={mainImage}
                    cardTitle={cardTitle}
                    avatarImg={avatarImg}
                    avatarName={avatarTitle}
                  />
                </Link>
              );
            }
          )}
        </div>
      </div>
    </div>
  );
};

export default DiscoverNFT;
