import { Link } from "react-router-dom";

import SectionTitle from "../../../components/ui/Titles/SectionTitle";
import WhiteBtn from "../../../components/ui/Buttons/WhiteBtn";
import Timer from "../../../components/ui/Timer/Timer";

import magicBcImage from "../../../images/PNG/magicMashroomBc.png";
import shroomieAvatar from "../../../images/SVG/shroomieAvatar.svg";
import eyeIcon from "../../../images/SVG/eyeIcon.svg";

import "../../../styles/Home/magicMashroom.css";

const MagicMashroom = () => {
  return (
    <div
      className="magicMashroomSection"
      style={{
        backgroundImage: `url(${magicBcImage})`,
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        height: "100vh",
        backgroundPosition: "center",
      }}
    >
      <div className="container">
        <div className="leftSide">
          <Link to={"Artist"}>
            <div className="avatarItem">
              <img src={shroomieAvatar} alt="avatar" />
              <span>Shroomie</span>
            </div>
          </Link>
          <div className="mashroomBtTitle">
            <SectionTitle sectionTitle={"Magic Mashrooms"} />
          </div>
          <div className="rightTimerTablet">
            <div className="rightTimer">
              <Timer hour={59} />
            </div>
          </div>
          <Link to={"NFTPages"}>
            <WhiteBtn title={"See NFT"} image={eyeIcon} />
          </Link>
        </div>
        <div className="rightTimer">
          <Timer hour={59} />
        </div>
      </div>
    </div>
  );
};

export default MagicMashroom;
