import PropTypes from "prop-types";
import SectionTitle from "../../../components/ui/Titles/SectionTitle";

import "../../../styles/Home/trendingCollection.css";
import { useState } from "react";

const Collectioncards = ({
  mainBigImg,
  fMiddleImg,
  sMiddleImg,
  imageCount,
  bottomTitle,
  avatarName,
  avatarImg,
}) => {
  const [mainImages, setMainImages] = useState(mainBigImg);

  const middleImages = [
    { id: 1, image: fMiddleImg, imgCountNum: imageCount },
    { id: 2, image: sMiddleImg, imgCountNum: imageCount },
    { id: 3, image: mainBigImg, imgCountNum: imageCount },
  ];

  const putMainImage = (img) => {
    img !== null ? setMainImages(img) : setMainImages(mainBigImg);
  };

  return (
    <>
      <div className="trendingBottomItems">
        <div className="trendingBottomItem">
          <div className="topImg">
            <img src={mainImages} alt="dogImg" id="trendingMainImg" />
          </div>
          <div className="middleImages">
            {middleImages.map(({ id, image, imgCountNum }) => {
              return (
                <div
                  className="middleImg"
                  key={id}
                  onClick={() => putMainImage(image)}
                >
                  <img src={image} alt="bearImg" />
                  <p>{`${imgCountNum}+`}</p>
                </div>
              );
            })}
          </div>
          <div className="bottomTexts">
            <SectionTitle sectionTitle={bottomTitle} fontSize={22} />
            <div className="trendingAvatar">
              <img src={avatarImg} alt="foxImg" />
              <span>{avatarName}</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

Collectioncards.propTypes = {
  mainBigImg: PropTypes.any,
  fMiddleImg: PropTypes.any,
  sMiddleImg: PropTypes.any,
  imageCount: PropTypes.string,
  bottomTitle: PropTypes.string,
  avatarName: PropTypes.string,
  avatarImg: PropTypes.any,
};

export default Collectioncards;
