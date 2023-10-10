import { NavLink } from "react-router-dom";
import SecondaryBtn from "../ui/Buttons/SecondaryBtn";
import logo from "../../images/SVG/Logo.svg";
import userIcon from "../../images/SVG/UseIconr.svg";
import "../../styles/componentStyles/NavBar.css";

const NavBar = () => {
  return (
    <div className="navBar">
      <div className="logo">
        <NavLink to="/">
          <img src={logo} alt="logo" />
        </NavLink>
      </div>
      <ul className="navMenu">
        <li>
          <NavLink to="MarketPlace">Marketplace</NavLink>
        </li>
        <li>
          <NavLink to="Rankings">Rankings</NavLink>
        </li>
        <li>
          <NavLink to="CreateWallet">Connect a wallet</NavLink>
        </li>
        <NavLink to="CreateAccount">
          <SecondaryBtn
            title="Sign Up"
            image={userIcon}
            padding="0 30px"
            height={60}
          />
        </NavLink>
      </ul>
    </div>
  );
};

export default NavBar;
