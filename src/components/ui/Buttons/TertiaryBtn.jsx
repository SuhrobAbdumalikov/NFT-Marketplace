import PropTypes from "prop-types";
import "../../../styles/componentStyles/Buttons.css";

const TertiaryBtn = ({ type, title, image, height, padding }) => {
  return (
    <div
      className={`${
        !type && type !== "outline" ? "secondaryBtn" : "outlineSecondaryBtn"
      }`}
      style={
        height && padding
          ? { height: height, padding: padding }
          : { height: 46, padding: "0 50px" }
      }
    >
      {image ? <img src={image} alt="btnImg" /> : null}
      <p>{title}</p>
    </div>
  );
};

TertiaryBtn.propTypes = {
  type: PropTypes.string,
  title: PropTypes.string,
  image: PropTypes.any,
  height: PropTypes.any,
  padding: PropTypes.any,
};

export default TertiaryBtn;
