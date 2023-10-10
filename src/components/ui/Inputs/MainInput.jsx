import PropTypes from "prop-types";
import "../../../styles/componentStyles/Inputs.css";

const MainInput = ({ placeholder, type, image, padding }) => {
  return (
    <div className="mainInputDiv">
      {image ? <img src={image} alt="" /> : null}
      <input
        type={type}
        placeholder={placeholder}
        style={padding ? { padding: padding } : null}
      />
    </div>
  );
};
MainInput.propTypes = {
  type: PropTypes.string,
  placeholder: PropTypes.string,
  image: PropTypes.any,
  padding: PropTypes.any,
};

export default MainInput;
