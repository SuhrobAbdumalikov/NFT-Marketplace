import { Link } from "react-router-dom";
import { categoriesCardData } from "../__mock__/homeData";

import CatigoriesCard from "../components/CatigoriesCard";
import SectionTitle from "../../../components/ui/Titles/SectionTitle";

import "../../../styles/Home/browseCategories.css";

const BrowseCatigories = () => {
  return (
    <div className="BrowseCategoriesSection">
      <div className="container">
        <SectionTitle sectionTitle={"Browse Categories"} />
        <div className="bottomCards">
          {categoriesCardData.map(
            ({ id, cardBackImage, cardHoverIcon, cardTitle }) => {
              return (
                <Link to={"MarketPlace"} key={id}>
                  <CatigoriesCard
                    cardBcImg={cardBackImage}
                    cardHoverIcon={cardHoverIcon}
                    cardTitle={cardTitle}
                  />
                </Link>
              );
            }
          )}
        </div>
      </div>
    </div>
  );
};

export default BrowseCatigories;
