import PropTypes from "prop-types";
import "../../../styles/componentStyles/Titles.css";

const SectionTitle = ({ sectionTitle,fontSize }) => {
  return <h3 style={fontSize ? {fontSize:fontSize} : null} className="sectionTitle">{sectionTitle}</h3>;
};
SectionTitle.propTypes = {
  sectionTitle: PropTypes.string,
  fontSize: PropTypes.any,
};

export default SectionTitle;
