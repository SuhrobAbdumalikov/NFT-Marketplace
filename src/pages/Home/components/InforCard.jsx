import PropTypes from "prop-types";

import "../../../styles/Home/howItWork.css";

const InforCard = ({ cardImg, cardTitle, cardDescription }) => {
  return (
    <div className="InfoCard">
      <img src={cardImg} alt="InfoCard" />
      <div className="infoCardTexts">
        <h3>{cardTitle}</h3>
        <p>{cardDescription}</p>
      </div>
    </div>
  );
};

InforCard.propTypes = {
  cardImg: PropTypes.any,
  cardTitle: PropTypes.string,
  cardDescription: PropTypes.string,
};

export default InforCard;
