import { InfoCardData } from "../__mock__/HomeData";
import DescriptionTitle from "../../../components/ui/Titles/DescriptionTitle";
import SectionTitle from "../../../components/ui/Titles/SectionTitle";
import InforCard from "../components/InforCard";

import "../../../styles/Home/howItWork.css";

const HowItWorks = () => {
  return (
    <div className="howItWorksSection">
      <div className="container">
        <div className="topTexts">
          <SectionTitle sectionTitle={"How it works"} />
          <DescriptionTitle description={"Find out how to get started"} />
        </div>
        <div className="bottomCards">
          {InfoCardData.map(({ id, cardImg, cardTitle, cardDescription }) => {
            return (
              <InforCard
                key={id}
                cardImg={cardImg}
                cardTitle={cardTitle}
                cardDescription={cardDescription}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default HowItWorks;
