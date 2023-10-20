import NavBar from "../components/NavBar/NavBar";
import Footer from "../components/Footer/Footer";
import { Outlet } from "react-router-dom";
import { useEffect } from "react";
import { useState } from "react";
import { styles } from "../utils/tailwindStyle";
import Aos from "aos";
import "aos/dist/aos.css";

const RouteLayout = () => {
  const [isOpen, setisOpen] = useState(false);

  Aos.init({
    duration: 1800,
  });

  useEffect(() => {
    setTimeout(() => {
      setisOpen(true);
    }, 2500);
    setisOpen(false);
  }, []);

  return (
    <>
      {!isOpen ? (
        <div className="flex items-center justify-center h-screen saturate-15 w-full bg-gradient-to-r from-gray-900 to-violet-900">
          <div>
            <img
              src="/assets/Storefront.svg"
              alt="logoImg"
              className="w-[70px] mr-2"
              data-aos="zoom-in"
            />
          </div>
          <div className="flex gap-1 mr-10">
            <p className={styles.textLogo} data-aos="fade-down">
              N
            </p>
            <p className={styles.textLogo} data-aos="fade-up">
              F
            </p>
            <p className={styles.textLogo} data-aos="fade-down">
              T
            </p>
          </div>
          <div className="flex gap-1">
            <p className={styles.textLogo} data-aos="fade-up">
              M
            </p>
            <p className={styles.textLogo} data-aos="fade-down">
              a
            </p>
            <p className={styles.textLogo} data-aos="fade-right">
              r
            </p>
            <p className={styles.textLogo} data-aos="fade-left">
              k
            </p>
            <p className={styles.textLogo} data-aos="fade-up">
              e
            </p>
            <p className={styles.textLogo} data-aos="fade-down">
              t
            </p>
            <p className={styles.textLogo} data-aos="fade-left">
              p
            </p>
            <p className={styles.textLogo} data-aos="fade-right">
              l
            </p>
            <p className={styles.textLogo} data-aos="fade-up">
              a
            </p>
            <p className={styles.textLogo} data-aos="fade-down">
              c
            </p>
            <p className={styles.textLogo} data-aos="fade-right">
              e
            </p>
          </div>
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
