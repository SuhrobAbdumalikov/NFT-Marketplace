import { Link } from "react-router-dom";

import ArtistCard from "../../../components/ui/ArtistCards/ArtistCard";
import SecondaryBtn from "../../../components/ui/Buttons/SecondaryBtn";
import DescriptionTitle from "../../../components/ui/Titles/DescriptionTitle";
import SectionTitle from "../../../components/ui/Titles/SectionTitle";

import rocketOuline from "../../../images/SVG/RocketLaunchOutline.svg";
import keepitrealAvatar from "../../../images/SVG/keepitrealAvatar.svg";
import digilab from "../../../images/SVG/digilabAvatar.svg";
import gravityOne from "../../../images/SVG/gravityOneAvatar.svg";
import juanie from "../../../images/SVG/juanieAvatar.svg";
import bluehale from "../../../images/SVG/bluewhale.svg";
import mrsFox from "../../../images/SVG/msrFox.svg";
import shromie from "../../../images/SVG/shroomieAvatar.svg";
import robotica from "../../../images/SVG/robotica.svg";
import rustyRobot from "../../../images/SVG/rustyRobot.svg";
import animakid from "../../../images/SVG/animakid.svg";
import dotgu from "../../../images/SVG/dotkuu.svg";
import ghiblier from "../../../images/SVG/ghiblierAvatar.svg";

import "../../../styles/Home/topArtists.css";

const TopArtists = () => {
  return (
    <div className="TopCreatorsSection">
      <div className="container">
        <div className="topSide">
          <div className="leftTexts">
            <SectionTitle sectionTitle={"Top creators"} />
            <DescriptionTitle
              description={"Checkout Top Rated Creators on the NFT Marketplace"}
            />
          </div>
          <Link to={"Rankings"}>
            <SecondaryBtn
              type={"outline"}
              title={"View Rankings"}
              image={rocketOuline}
            />
          </Link>
        </div>
        <div className="bottomCards">
          <Link to={"Artist"}>
            <ArtistCard
              cardNum={1}
              cardName={"Keepitreal"}
              avatarImg={keepitrealAvatar}
            />
          </Link>
          <Link to={"Artist"}>
            <ArtistCard cardNum={2} cardName={"DigiLab"} avatarImg={digilab} />
          </Link>
          <Link to={"Artist"}>
            <ArtistCard
              cardNum={3}
              cardName={"GravityOne"}
              avatarImg={gravityOne}
            />
          </Link>
          <Link to={"Artist"}>
            <ArtistCard cardNum={4} cardName={"Juanie"} avatarImg={juanie} />
          </Link>
          <Link to={"Artist"}>
            <ArtistCard
              cardNum={5}
              cardName={"BlueWhale"}
              avatarImg={bluehale}
            />
          </Link>
          <Link to={"Artist"}>
            <ArtistCard cardNum={6} cardName={"mr fox"} avatarImg={mrsFox} />
          </Link>
          <Link to={"Artist"}>
            <ArtistCard cardNum={7} cardName={"Shroomie"} avatarImg={shromie} />
          </Link>
          <Link to={"Artist"}>
            <ArtistCard
              cardNum={8}
              cardName={"robotica"}
              avatarImg={robotica}
            />
          </Link>
          <Link to={"Artist"}>
            <ArtistCard
              cardNum={9}
              cardName={"RustyRobot"}
              avatarImg={rustyRobot}
            />
          </Link>
          <Link to={"Artist"}>
            <ArtistCard
              cardNum={10}
              cardName={"animakid"}
              avatarImg={animakid}
            />
          </Link>
          <Link to={"Artist"}>
            <ArtistCard cardNum={11} cardName={"Dotgu"} avatarImg={dotgu} />
          </Link>
          <Link to={"Artist"}>
            <ArtistCard
              cardNum={12}
              cardName={"Ghiblier"}
              avatarImg={ghiblier}
            />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default TopArtists;
