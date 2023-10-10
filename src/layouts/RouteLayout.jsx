import NavBar from "../components/NavBar/NavBar";
import Footer from "../components/Footer/Footer";
import { Outlet } from "react-router-dom";

const RouteLayout = () => {
  return (
    <>
      <div className="navContainer">
        <NavBar />
      </div>
      <main>
        <Outlet />
      </main>
      <div className="navContainer">
        <Footer />
      </div>
    </>
  );
};

export default RouteLayout;
