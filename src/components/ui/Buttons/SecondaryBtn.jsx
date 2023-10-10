import PropTypes from "prop-types";
import "../../../styles/componentStyles/Buttons.css";

const SecondaryBtn = ({ type, title, image, height, padding }) => {
  return (
    <div
      className={`${
        !type && type !== "outline" ? "secondaryBtn" : "outlineSecondaryBtn"
      }`}
      style={
        height && padding
          ? { height: height, padding: padding }
          : { height: 60, padding: "0 50px" }
      }
    >
      {image ? <img src={image} alt="btnImg" /> : null}
      <p>{title}</p>
    </div>
  );
};

SecondaryBtn.propTypes = {
  type: PropTypes.string,
  title: PropTypes.string,
  image: PropTypes.any,
  height: PropTypes.any,
  padding: PropTypes.any,
};

export default SecondaryBtn;
