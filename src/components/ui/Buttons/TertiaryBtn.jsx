import PropTypes from "prop-types";
import "../../../styles/componentStyles/Buttons.css";

const TertiaryBtn = ({ type, title, image, height }) => {
  return (
    <div
      className={`${
        !type && type !== "outline" ? "secondaryBtn" : "outlineSecondaryBtn"
      }`}
      style={height ? { height: height } : { height: 46 }}
    >
      <img src={image} alt="btnImg" />
      <p>{title}</p>
    </div>
  );
};

TertiaryBtn.propTypes = {
  type: PropTypes.string,
  title: PropTypes.string,
  image: PropTypes.any,
  height: PropTypes.any,
};

export default TertiaryBtn;
