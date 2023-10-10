import PropTypes from "prop-types";
import "../../../styles/componentStyles/Buttons.css";

const SecondaryBtn = ({ type, title, image, height }) => {
  return (
    <div
      className={`${
        !type && type !== "outline" ? "secondaryBtn" : "outlineSecondaryBtn"
      }`}
      style={height ? { height: height } : { height: 60, }}
    >
      <img src={image} alt="btnImg" />
      <p>{title}</p>
    </div>
  );
};

SecondaryBtn.propTypes = {
  type: PropTypes.string,
  title: PropTypes.string,
  image: PropTypes.any,
  height: PropTypes.any,
};

export default SecondaryBtn;
