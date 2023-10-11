import ArtImg from "../../../images/PNG/ArtBcImg.png";
import CollectiblesBc from "../../../images/PNG/collectiblesBc.png";
import MusicBc from "../../../images/PNG/musicBc.png";
import PhotographyBc from "../../../images/PNG/photraphyBc.png";
import videoBC from "../../../images/PNG/videoBc.png";
import UtilityBc from "../../../images/PNG/utilitBc.png";
import SportBc from "../../../images/PNG/sportBc.png";
import VirtualBc from "../../../images/PNG/virtualWorldBc.png";
import paintPrush from "../../../images/SVG/PaintBrush.svg";
import swatches from "../../../images/SVG/Swatches.svg";
import Music from "../../../images/SVG/MusicNotes.svg";
import camera from "../../../images/SVG/Camera.svg";
import VideoCamera from "../../../images/SVG/VideoCamera.svg";
import magicWand from "../../../images/SVG/MagicWand.svg";
import basketboll from "../../../images/SVG/Basketball.svg";
import planetIcon from "../../../images/SVG/Planet.svg";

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
