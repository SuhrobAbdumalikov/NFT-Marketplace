import PropTypes from "prop-types";
import "../../../styles/componentStyles/Inputs.css";

const MainInput = ({ placeholder, type, image, padding, width }) => {
  return (
    <div className="mainInputDiv">
      {image ? <img src={image} alt="" /> : null}
      <input
        type={type}
        placeholder={placeholder}
        style={
          padding && width ? { padding: padding, width: width } : undefined
        }
      />
    </div>
  );
};
MainInput.propTypes = {
  type: PropTypes.string,
  placeholder: PropTypes.string,
  image: PropTypes.any,
  padding: PropTypes.any,
  width: PropTypes.any,
};

export default MainInput;
