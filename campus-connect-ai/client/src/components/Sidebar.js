// Sidebar.js FULL FIX

import "./Sidebar.css";

import { Link, useLocation } from "react-router-dom";

import {
  FaHome,
  FaRobot,
  FaFileAlt,
  FaBook,
  FaChartLine,
  FaPlayCircle,
  FaCalendarCheck,
  FaSignOutAlt,
} from "react-icons/fa";

function Sidebar() {

  const location = useLocation();

  return (

    <div className="sidebar">

      {/* LOGO */}

      <div className="logoSection">

        <div className="logoCircle">
          AI
        </div>

        <div>
          <h2>Campus Connect</h2>

          <p>
            Your Smart Campus Companion
          </p>
        </div>

      </div>

      {/* MENU */}

      <div className="menuSection">

        <Link
          to="/dashboard"
          className={
            location.pathname === "/dashboard"
              ? "menuItem active"
              : "menuItem"
          }
        >
          <FaHome />
          <span>Dashboard</span>
        </Link>

        <Link
          to="/ask-ai"
          className={
            location.pathname === "/ask-ai"
              ? "menuItem active"
              : "menuItem"
          }
        >
          <FaRobot />
          <span>Ask AI</span>
        </Link>

        <Link
          to="/papers"
          className={
            location.pathname === "/papers"
              ? "menuItem active"
              : "menuItem"
          }
        >
          <FaFileAlt />
          <span>Previous Papers</span>
        </Link>

        <Link
          to="/notes"
          className={
            location.pathname === "/notes"
              ? "menuItem active"
              : "menuItem"
          }
        >
          <FaBook />
          <span>Generate Notes</span>
        </Link>

        <Link
          to="/study-analyser"
          className={
            location.pathname === "/study-analyser"
              ? "menuItem active"
              : "menuItem"
          }
        >
          <FaChartLine />
          <span>Study Analyser</span>
        </Link>

        {/* VIDEO FIX */}

        <Link
          to="/videos"
          className={
            location.pathname === "/videos"
              ? "menuItem active"
              : "menuItem"
          }
        >
          <FaPlayCircle />
          <span>Videos</span>
        </Link>

        <Link
          to="/attendance"
          className={
            location.pathname === "/attendance"
              ? "menuItem active"
              : "menuItem"
          }
        >
          <FaCalendarCheck />
          <span>Attendance</span>
        </Link>

      </div>

      {/* LOGOUT */}

      <div className="logoutSection">

        <Link
          to="/login"
          className="logoutBtn"
        >
          <FaSignOutAlt />
          <span>Logout</span>
        </Link>

      </div>

    </div>
  );
}

export default Sidebar;