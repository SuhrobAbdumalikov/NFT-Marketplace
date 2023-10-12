import PropTypes from "prop-types";
import SectionTitle from "../../../components/ui/Titles/SectionTitle";

import "../../../styles/Home/howItWork.css";

const InforCard = ({ cardImg, cardTitle, cardDescription }) => {
  return (
    <div className="InfoCard">
      <img src={cardImg} alt="InfoCard" />
      <SectionTitle sectionTitle={cardTitle} fontSize={22} />
      <p>{cardDescription}</p>
    </div>
  );
};

InforCard.propTypes = {
  cardImg: PropTypes.any,
  cardTitle: PropTypes.string,
  cardDescription: PropTypes.string,
};

export default InforCard;
