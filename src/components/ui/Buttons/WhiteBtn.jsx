import PropTypes from "prop-types";
import "../../../styles/componentStyles/Buttons.css";

const WhiteBtn = ({ title, image, height, padding }) => {
  return (
    <div
      className="whiteBtn"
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

WhiteBtn.propTypes = {
  type: PropTypes.string,
  title: PropTypes.string,
  image: PropTypes.any,
  height: PropTypes.any,
  padding: PropTypes.any,
};

export default WhiteBtn;
