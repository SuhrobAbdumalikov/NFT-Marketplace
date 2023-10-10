import PropTypes from "prop-types";
import "../../../styles/componentStyles/Titles.css";

const DescriptionTitle = ({ description }) => {
  return <p>{description}</p>;
};
DescriptionTitle.propTypes = {
  description: PropTypes.string,
};
export default DescriptionTitle;
