// TOPBAR / PROFILE SECTION FULL CODE

import React from "react";

import { Bell, Settings } from "lucide-react";

import { useNavigate } from "react-router-dom";

import "./Topbar.css";

const Topbar = () => {

  const navigate = useNavigate();

  const student =
    JSON.parse(localStorage.getItem("student"));

  return (

    <div className="topbar">

      {/* RIGHT SECTION */}

      <div className="topbar-right">

        {/* NOTIFICATION */}

        <div className="top-icon">
          <Bell size={22} />
        </div>

        {/* SETTINGS */}

        <div className="top-icon">
          <Settings size={22} />
        </div>

        {/* PROFILE */}

        <div
          className="profile-box"
          onClick={() => navigate("/profile")}
        >

          <div className="profile-avatar">

            {
              student?.name
                ? student.name.charAt(0).toUpperCase()
                : "S"
            }

          </div>

          <div>

            <h4>
              {student?.name || "Student"}
            </h4>

            <p>
              Student
            </p>

          </div>

        </div>

      </div>

    </div>

  );
};

export default Topbar;