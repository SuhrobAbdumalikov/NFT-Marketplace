import { NavLink } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faDiscord,
  faInstagram,
  faTwitter,
  faYoutube,
} from "@fortawesome/free-brands-svg-icons";

import MainInput from "../ui/Inputs/mainInput";
import SecondaryBtn from "../ui/Buttons/SecondaryBtn";

import logo from "../../images/SVG/Logo.svg";
import "../../styles/componentStyles/Footer.css";

const Footer = () => {
  return (
    <footer>
      <ul className="topFooter">
        <li className="logoContent">
          <NavLink to="/">
            <img src={logo} alt="logoImg" />
          </NavLink>
          <p>NFT marketplace UI created with Anima for Figma.</p>
          <span>Join our community</span>
          <div className="socialMedia">
            <FontAwesomeIcon icon={faDiscord} className="socialIcon" />
            <FontAwesomeIcon icon={faYoutube} className="socialIcon" />
            <FontAwesomeIcon icon={faTwitter} className="socialIcon" />
            <FontAwesomeIcon icon={faInstagram} className="socialIcon" />
          </div>
        </li>
        <li className="exploreContent">
          <h3>Explore</h3>
          <NavLink to="MarketPlace" className="link">
            Marketplace
          </NavLink>
          <NavLink to="Rankings" className="link">
            Rankings
          </NavLink>
          <NavLink to="CreateWallet" className="link">
            Connect a wallet
          </NavLink>
        </li>
        <li className="getEmailContent">
          <h3>Join our weekly digest</h3>
          <p>Get exclusive promotions & updates straight to your inbox.</p>
          <div className="getEmail">
            <MainInput
              placeholder={"Enter your email here"}
              padding="16px 20px"
              width={"300px"}
            />
            <div className="btnEmail">
              <SecondaryBtn title={"Subscribe"} height={56} padding="0 50px" />
            </div>
          </div>
        </li>
      </ul>
      <div className="bottomFooter">
        <a href="#0">Ⓒ NFT Market. Use this template freely.</a>
      </div>
    </footer>
  );
};

export default Footer;
