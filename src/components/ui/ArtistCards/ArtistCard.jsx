import PropTypes from "prop-types";

// import keepitrealAvatar from "../../../images/SVG/keepitrealAvatar.svg";
import "../../../styles/componentStyles/ArtistCards.css";

const ArtistCard = ({ cardNum, avatarImg, cardName, width }) => {
  return (
    <div className="ArtistCard" style={width ? { width: width } : null}>
      <div className="avatarView">
        <span>{cardNum}</span>
        <img src={avatarImg} alt="Avatar-Img" />
      </div>
      <div className="cardTexts">
        <h4>{cardName}</h4>
        <div className="totalSales">
          <span>Total Sales:</span>
          <span>34.53 ETH</span>
        </div>
      </div>
    </div>
  );
};

ArtistCard.propTypes = {
  cardName: PropTypes.string,
  cardNum: PropTypes.number,
  avatarImg: PropTypes.any,
  width: PropTypes.any,
};

export default ArtistCard;
