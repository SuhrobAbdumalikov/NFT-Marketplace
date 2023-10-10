import PropTypes from "prop-types";
import "../../../styles/componentStyles/Buttons.css";

const PrimaryBtn = ({ type, title, image, height, padding }) => {
  return (
    <div
      className={`${
        !type && type !== "outline" ? "primaryBtn" : "outlinePrimaryBtn"
      }`}
      style={
        height && padding
          ? { height: height, padding: padding }
          : { height: 72, padding: "0 50px" }
      }
    >
      <img src={image} alt="btnImg" />
      <p>{title}</p>
    </div>
  );
};

PrimaryBtn.propTypes = {
  type: PropTypes.string,
  title: PropTypes.string,
  image: PropTypes.any,
  height: PropTypes.any,
  padding: PropTypes.any,
};

export default PrimaryBtn;
