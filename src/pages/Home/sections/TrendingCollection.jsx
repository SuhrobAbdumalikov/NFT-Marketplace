import Collectioncards from "../components/Collectioncards";
import DescriptionTitle from "../../../components/ui/Titles/DescriptionTitle";
import SectionTitle from "../../../components/ui/Titles/SectionTitle";

import dogImg from "../../../images/PNG/trandingDogImg.png";
import foxImg from "../../../images/PNG/trandingFoxImg.png";
import bearImg from "../../../images/PNG/trandingBearImg.png";
import mainMashroom from "../../../images/PNG/trandingMashroom.png";
import middleMashroom from "../../../images/PNG/trandingMashroomMiddle.png";
import mainDiskoImg from "../../../images/PNG/trandingDiskkoMachine.png";
import middleDisko from "../../../images/PNG/trandingDiskkoMachineMiddle.png";
import middleDisko2 from "../../../images/PNG/trandingDiskkoMachineMiddle2.png";
import foxAvatar from "../../../images/SVG/trandingFoxAvatar.svg";
import shroomieAvatar from "../../../images/SVG/trandingShroomieAvatar.svg";
import robotAvatar from "../../../images/SVG/trandingRobotAvatar.svg";

import "../../../styles/Home/trendingCollection.css";

const TrendingCollection = () => {
  return (
    <div className="trendingCollectionSection">
      <div className="container">
        <div className="trendingTopTexts">
          <SectionTitle sectionTitle="Trending Collection" />
          <DescriptionTitle description="Checkout our weekly updated trending collection." />
        </div>
        <div className="trendingBottomItemsAll">
          <Collectioncards
            mainBigImg={dogImg}
            fMiddleImg={foxImg}
            sMiddleImg={bearImg}
            imageCount={"1025"}
            bottomTitle={"DSGN Animals"}
            avatarName={"MrFox"}
            avatarImg={foxAvatar}
          />
          <Collectioncards
            mainBigImg={mainMashroom}
            fMiddleImg={middleMashroom}
            sMiddleImg={mainMashroom}
            imageCount={"1025"}
            bottomTitle={"Magic Mushrooms"}
            avatarName={"Shroomie"}
            avatarImg={shroomieAvatar}
          />
          <Collectioncards
            mainBigImg={mainDiskoImg}
            fMiddleImg={middleDisko}
            sMiddleImg={middleDisko2}
            imageCount={"1025"}
            bottomTitle={"Disco Machines"}
            avatarName={"BeKind2Robots"}
            avatarImg={robotAvatar}
          />
        </div>
      </div>
    </div>
  );
};

export default TrendingCollection;
