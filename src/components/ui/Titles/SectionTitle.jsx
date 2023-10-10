import PropTypes from "prop-types";
import "../../../styles/componentStyles/Titles.css";

const SectionTitle = ({ sectionTitle }) => {
  return <h3>{sectionTitle}</h3>;
};
SectionTitle.propTypes = {
  sectionTitle: PropTypes.string,
};

export default SectionTitle;
