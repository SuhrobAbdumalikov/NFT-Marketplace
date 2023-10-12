import { Link } from "react-router-dom";
import SecondaryBtn from "../../../components/ui/Buttons/SecondaryBtn";
import MainInput from "../../../components/ui/Inputs/MainInput";
import DescriptionTitle from "../../../components/ui/Titles/DescriptionTitle";
import SectionTitle from "../../../components/ui/Titles/SectionTitle";

import subscribeImg from "../../../images/PNG/subscribeImg.png";
import emailIcon from "../../../images/SVG/emailIcon.svg";

import "../../../styles/Home/subscribeWidget.css";

const SubscribeWidgets = () => {
  return (
    <div className="subscribeSection">
      <div className="container">
        <div className="leftImg">
          <img src={subscribeImg} alt="subscribeImg" />
        </div>
        <div className="rightSide">
          <SectionTitle sectionTitle={"Join our weekly digest"} />
          <DescriptionTitle
            description={
              "Get exclusive promotions & updates straight to your inbox."
            }
          />
          <div className="emailAndBtn">
            <MainInput
              type={"email"}
              placeholder={"Enter your email here"}
              padding={"16px 20px"}
              width={"100%"}
            />
            <Link>
              <SecondaryBtn
                title={"Subscribe"}
                image={emailIcon}
                height={57}
                padding={"0 50px"}
              />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubscribeWidgets;
