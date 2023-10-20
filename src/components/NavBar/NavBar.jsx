import { NavLink } from "react-router-dom";
import SecondaryBtn from "../ui/Buttons/SecondaryBtn";
import logo from "../../images/SVG/Logo.svg";
import userIcon from "../../images/SVG/UseIconr.svg";
import "../../styles/componentStyles/NavBar.css";
import { useState } from "react";
import { faBars, faXmark } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const NavBar = () => {
  const [menu, setMenu] = useState(false);

  const handleChange = () => {
    setMenu((prev) => !prev);
  };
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
      <div className="menu" onClick={() => handleChange()}>
        {!menu ? (
          <>
            <FontAwesomeIcon icon={faBars} fontSize={24} />
          </>
        ) : (
          <div className="menuBar">
            <FontAwesomeIcon icon={faXmark} fontSize={25} className="xMark" />
            <ul className="navMenu openBar">
              <li>
                <NavLink to="MarketPlace">Marketplace</NavLink>
              </li>
              <li>
                <NavLink to="Rankings">Rankings</NavLink>
              </li>
              <li>
                <NavLink to="CreateWallet">Connect a wallet</NavLink>
              </li>
              <NavLink to="CreateAccount" className="btnTablet">
                <SecondaryBtn
                  title="Sign Up"
                  image={userIcon}
                  padding="0 30px"
                  height={60}
                />
              </NavLink>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default NavBar;
