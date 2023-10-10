import PropTypes from "prop-types";
import "../../../styles/componentStyles/Buttons.css";

const PrimaryBtn = ({ type, title, image, height }) => {
  return (
    <div
      className={`${
        !type && type !== "outline" ? "primaryBtn" : "outlinePrimaryBtn"
      }`}
      style={height ? { height: height } : { height: 72 }}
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
};

export default PrimaryBtn;
