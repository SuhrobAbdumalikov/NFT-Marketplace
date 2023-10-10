import NavBar from "../components/NavBar/NavBar";
import { Outlet } from "react-router-dom";

const RouteLayout = () => {
  return (
    <>
      <header>
        <div className="navContainer">
          <NavBar />
        </div>
      </header>
      <main>
        <Outlet />
      </main>
      <footer></footer>
    </>
  );
};

export default RouteLayout;
