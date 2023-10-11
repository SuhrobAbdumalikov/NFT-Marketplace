import PropTypes from "prop-types";
import "../../../styles/componentStyles/Titles.css";

const DescriptionTitle = ({ description, width }) => {
  return <p style={width ? { width: width } : null}>{description}</p>;
};
DescriptionTitle.propTypes = {
  description: PropTypes.string,
  width: PropTypes.any,
};
export default DescriptionTitle;
