import PropTypes from "prop-types";

const CatigoriesCard = ({ cardBcImg, cardHoverIcon, cardTitle }) => {
  return (
    <div className="CatigoriesCard">
      <div className="cardImg">
        <img src={cardBcImg} alt="cardImg" />
        <div className="hoverImg">
          <img src={cardHoverIcon} alt="iconImg" />
        </div>
      </div>
      <h4>{cardTitle}</h4>
    </div>
  );
};

CatigoriesCard.propTypes = {
  cardBcImg: PropTypes.any,
  cardHoverIcon: PropTypes.any,
  cardTitle: PropTypes.string,
};

export default CatigoriesCard;
