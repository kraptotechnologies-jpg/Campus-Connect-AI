import { useEffect } from "react";

import { useNavigate } from "react-router-dom";

import "./Splash.css";

function Splash() {

  const navigate = useNavigate();

  useEffect(() => {

    const timer = setTimeout(() => {

      navigate("/login");

    }, 2800);

    return () => clearTimeout(timer);

  }, [navigate]);

  return (

    <div className="splash">

      {/* BG GLOW */}

      <div className="splashGlow"></div>

      {/* LOADING RING */}

      <div className="ringWrapper">

        <div className="loadingRing"></div>

        <div className="logoCircle">

          <h1>CC</h1>

        </div>

      </div>

      {/* TEXT */}

      <h1 className="titleAnim">
        Campus Connect AI
      </h1>

      <p className="subText">
        Your Smart Campus Companion
      </p>

    </div>
  );
}

export default Splash;