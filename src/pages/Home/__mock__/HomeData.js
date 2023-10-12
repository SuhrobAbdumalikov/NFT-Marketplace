import ArtImg from "../../../images/PNG/ArtBcImg.png";
import CollectiblesBc from "../../../images/PNG/collectiblesBc.png";
import MusicBc from "../../../images/PNG/musicBc.png";
import PhotographyBc from "../../../images/PNG/photraphyBc.png";
import videoBC from "../../../images/PNG/videoBc.png";
import UtilityBc from "../../../images/PNG/utilitBc.png";
import SportBc from "../../../images/PNG/sportBc.png";
import VirtualBc from "../../../images/PNG/virtualWorldBc.png";
import discoverCardImg from "../../../images/PNG/discoverCardImg.png";
import discoverCardImg2 from "../../../images/PNG/discoverCardImg2.png";
import discoverCardImg3 from "../../../images/PNG/discoverCardImg3.png";
import inforCardIm1 from "../../../images/PNG/infoIcon1.png";
import inforCardIm2 from "../../../images/PNG/infoIcon2.png";
import inforCardIm3 from "../../../images/PNG/infoIcon3.png";

import paintPrush from "../../../images/SVG/PaintBrush.svg";
import swatches from "../../../images/SVG/Swatches.svg";
import Music from "../../../images/SVG/MusicNotes.svg";
import camera from "../../../images/SVG/Camera.svg";
import VideoCamera from "../../../images/SVG/VideoCamera.svg";
import magicWand from "../../../images/SVG/MagicWand.svg";
import basketboll from "../../../images/SVG/Basketball.svg";
import planetIcon from "../../../images/SVG/Planet.svg";
import moondancer from "../../../images/SVG/moondancerAvatar.svg";
import nebulaKid from "../../../images/SVG/nebulaKidAvatar.svg";
import spaceOne from "../../../images/SVG/spaceOneAvatar.svg";

export const categoriesCardData = [
  {
    id: 1,
    cardBackImage: ArtImg,
    cardHoverIcon: paintPrush,
    cardTitle: "Art",
  },
  {
    id: 2,
    cardBackImage: CollectiblesBc,
    cardHoverIcon: swatches,
    cardTitle: "Collectibles",
  },
  {
    id: 3,
    cardBackImage: MusicBc,
    cardHoverIcon: Music,
    cardTitle: "Music",
  },
  {
    id: 4,
    cardBackImage: PhotographyBc,
    cardHoverIcon: camera,
    cardTitle: "Photography",
  },
  {
    id: 5,
    cardBackImage: videoBC,
    cardHoverIcon: VideoCamera,
    cardTitle: "Video",
  },
  {
    id: 6,
    cardBackImage: UtilityBc,
    cardHoverIcon: magicWand,
    cardTitle: "Utility",
  },
  {
    id: 7,
    cardBackImage: SportBc,
    cardHoverIcon: basketboll,
    cardTitle: "Sport",
  },
  {
    id: 8,
    cardBackImage: VirtualBc,
    cardHoverIcon: planetIcon,
    cardTitle: "Virtual Worlds",
  },
];

export const discoverNFTSCardData = [
  {
    id: 1,
    cardTitle: "Distant Galaxy",
    mainImage: discoverCardImg,
    avatarImg: moondancer,
    avatarTitle: "MoonDancer",
  },
  {
    id: 1,
    cardTitle: "Life On Edena",
    mainImage: discoverCardImg2,
    avatarImg: nebulaKid,
    avatarTitle: "NebulaKid",
  },
  {
    id: 1,
    cardTitle: "AstroFiction",
    mainImage: discoverCardImg3,
    avatarImg: spaceOne,
    avatarTitle: "MoonDancer",
  },
];

export const InfoCardData = [
  {
    id: 1,
    cardImg: inforCardIm1,
    cardTitle: "Setup Your wallet",
    cardDescription:
      "Set up your wallet of choice. Connect it to the Animarket by clicking the wallet icon in the top right corner.",
  },
  {
    id: 2,
    cardImg: inforCardIm2,
    cardTitle: "Create Collection",
    cardDescription:
      "Upload your work and setup your collection. Add a description, social links and floor price.",
  },
  {
    id: 3,
    cardImg: inforCardIm3,
    cardTitle: "Start Earning",
    cardDescription:
      "Choose between auctions and fixed-price listings. Start earning by selling your NFTs or trading others.",
  },
];
