import PropTypes from "prop-types";
import SectionTitle from "../Titles/SectionTitle";

import "../../../styles/componentStyles/DiscoverCard.css";

const DiscoverCards = ({ mainImg, cardTitle, avatarImg, avatarName }) => {
  return (
    <div className="discoverCards">
      <div className="topImage">
        <img src={mainImg} alt="disCoverCardImg" />
      </div>
      <div className="discoverBottomTexts">
        <div className="middleTexts">
          <SectionTitle sectionTitle={cardTitle} fontSize={22} />
          <div className="avatar">
            <img src={avatarImg} alt="avatar-img" />
            <span>{avatarName}</span>
          </div>
        </div>
        <div className="bottomPrices">
          <div className="leftPrices">
            <span>Price</span>
            <p>1.63 ETH</p>
          </div>
          <div className="rightPrices">
            <span>Highest Bid</span>
            <p>0.33 wETH</p>
          </div>
        </div>
      </div>
    </div>
  );
};

DiscoverCards.propTypes = {
  mainImg: PropTypes.any,
  cardTitle: PropTypes.string,
  avatarImg: PropTypes.any,
  avatarName: PropTypes.string,
};

export default DiscoverCards;
