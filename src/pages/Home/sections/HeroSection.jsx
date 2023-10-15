import { Link } from "react-router-dom";
import NumberCounter from "number-counter";
import DescriptionTitle from "../../../components/ui/Titles/DescriptionTitle";

import SecondaryBtn from "../../../components/ui/Buttons/SecondaryBtn";
import rockedIcon from "../../../images/SVG/RocketLaunch.svg";
import heroImg from "../../../images/PNG/heroImg.png";
import avatarImg from "../../../images/SVG/AvatarheroRight.svg";

import "../../../styles/Home/hero.css";

const HeroSection = () => {
  return (
    <div className="heroSection">
      <div className="container">
        <div className="leftTexts">
          <h1>Discover digital art & Collect NFTs</h1>
          <DescriptionTitle
            description="NFT marketplace UI created
            with Anima for Figma. Collect, buy and
            sell art from more than 20k NFT artists."
          />
          <div className="rightImagesTablet">
            <div className="rightImages">
              <div className="heroImg">
                <img src={heroImg} alt="hero-img" loading="lazy" />
              </div>
              <div className="rightTexts">
                <h4>Space Walking</h4>
                <div className="heroAnimakid">
                  <img src={avatarImg} alt="" />
                  <p>Animakid</p>
                </div>
              </div>
            </div>
          </div>
          <Link to="CreateAccount">
            <SecondaryBtn title="Get Started" image={rockedIcon} />
          </Link>
          <div className="sales">
            <div className="totalSales">
              <h4>
                <NumberCounter end={240} delay={2} postFix="k+" />
              </h4>
              <p>Total Sale</p>
            </div>
            <div className="auctions">
              <h4>
                <NumberCounter end={100} delay={2} postFix="k+" />
              </h4>
              <p>Auctions</p>
            </div>
            <div className="artists">
              <h4>
                <NumberCounter end={240} delay={2} postFix="k+" />
              </h4>
              <p>Artists</p>
            </div>
          </div>
        </div>
        <div className="rightImages">
          <div className="heroImg">
            <img src={heroImg} alt="hero-img" loading="lazy" />
          </div>
          <div className="rightTexts">
            <h4>Space Walking</h4>
            <div className="heroAnimakid">
              <img src={avatarImg} alt="" />
              <p>Animakid</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
