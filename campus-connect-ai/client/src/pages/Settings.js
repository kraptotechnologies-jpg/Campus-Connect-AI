// src/pages/Settings.js

import { useState } from "react";

import Sidebar from "../components/Sidebar";

import "./Settings.css";

function Settings() {

  const [darkMode, setDarkMode] =
    useState(true);

  return (

    <div
      className={
        darkMode
          ? "settingsPage dark"
          : "settingsPage light"
      }
    >

      <Sidebar />

      <div className="settingsContainer">

        {/* HEADER */}

        <div className="settingsHeader">

          <h1>
            Settings ⚙️
          </h1>

          <p>
            Manage Your Campus Connect AI
          </p>

        </div>

        {/* DARK MODE */}

        <div className="settingsCard">

          <div>

            <h2>
              Dark / Light Mode
            </h2>

            <p>
              Change application theme
            </p>

          </div>

          <button
            className="toggleBtn"

            onClick={() =>
              setDarkMode(!darkMode)
            }
          >

            {darkMode
              ? "Light Mode ☀️"
              : "Dark Mode 🌙"}

          </button>

        </div>

        {/* HELP SECTION */}

        <div className="settingsCard">

          <h2>
            Help & Guide 📘
          </h2>

          <ul>

            <li>
              Open Ask AI section to ask
              engineering doubts.
            </li>

            <li>
              Use AI Notes Generator to
              create smart notes.
            </li>

            <li>
              Download generated notes
              as PDF.
            </li>

            <li>
              Watch semester wise videos
              from Videos section.
            </li>

            <li>
              Access previous year papers
              for exam preparation.
            </li>

            <li>
              Use Study Analyzer to track
              study progress.
            </li>

            <li>
              Login system keeps your
              learning personalized.
            </li>

          </ul>

        </div>

        {/* ABOUT APP */}

        <div className="settingsCard">

          <h2>
            About This App 🚀
          </h2>

          <ul>

            <li>
              AI Powered Engineering
              Learning Platform
            </li>

            <li>
              Smart Semester Wise
              Learning System
            </li>

            <li>
              AI Assistant for Polytechnic
              & Engineering Students
            </li>

            <li>
              AI Notes Generator
            </li>

            <li>
              PDF Download Support
            </li>

            <li>
              Smart Previous Papers
              System
            </li>

            <li>
              Video Learning Platform
            </li>

            <li>
              Modern ChatGPT Style UI
            </li>

            <li>
              Responsive Dark/Light Theme
            </li>

          </ul>

        </div>

        {/* CREATED BY */}

        <div className="settingsCard">

          <h2>
            Created By 👨‍💻
          </h2>

          <p>
            • Vinayak Udeniya
          </p>

          <p>
            • Nauratan Bansotiya
          </p>

          <p>
            • Pankaj Kardate
          </p>

        </div>

      </div>

    </div>
  );
}

export default Settings;