import NavBar from "../components/NavBar/NavBar";
import Footer from "../components/Footer/Footer";
import { Outlet } from "react-router-dom";
import { useEffect } from "react";
import { useState } from "react";

const RouteLayout = () => {
  const [isOpen, setisOpen] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      setisOpen(true);
    }, 2000);
    setisOpen(false);
  }, []);

  return (
    <>
      {!isOpen ? (
        <div className="flex items-center justify-center h-screen">
          <h1 className="text-4xl">Welcome Our Site!</h1>
        </div>
      ) : (
        <>
          <div className="navContainer">
            <NavBar />
          </div>
          <main>
            <Outlet />
          </main>
          <div className="container">
            <Footer />
          </div>
        </>
      )}
    </>
  );
};

export default RouteLayout;
