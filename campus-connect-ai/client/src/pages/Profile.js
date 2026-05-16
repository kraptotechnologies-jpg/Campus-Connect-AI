// src/pages/Profile.js

import { useState, useEffect } from "react";

import Sidebar from "../components/Sidebar";

import "./Profile.css";

function Profile() {

  // STATES

  const [name, setName] =
    useState("");

  const [mobile, setMobile] =
    useState("");

  const [semester, setSemester] =
    useState("");

  const [year, setYear] =
    useState("");

  // LOAD SAVED DATA

  useEffect(() => {

    const savedName =
      localStorage.getItem("profileName");

    const savedMobile =
      localStorage.getItem("profileMobile");

    const savedSemester =
      localStorage.getItem("profileSemester");

    const savedYear =
      localStorage.getItem("profileYear");

    if(savedName)
      setName(savedName);

    if(savedMobile)
      setMobile(savedMobile);

    if(savedSemester)
      setSemester(savedSemester);

    if(savedYear)
      setYear(savedYear);

  }, []);

  // SAVE PROFILE

  const saveProfile = () => {

    localStorage.setItem(
      "profileName",
      name
    );

    localStorage.setItem(
      "profileMobile",
      mobile
    );

    localStorage.setItem(
      "profileSemester",
      semester
    );

    localStorage.setItem(
      "profileYear",
      year
    );

    alert(
      "Profile Saved Successfully 😍"
    );
  };

  return (

    <div className="profilePage">

      <Sidebar />

      <div className="profileContainer">

        {/* HEADER */}

        <div className="profileHeader">

          <div className="profileAvatar">

            {name
              ? name.charAt(0)
              : "S"}

          </div>

          <div>

            <h1>
              {name || "Student"}
            </h1>

            <p>
              Campus Connect AI User
            </p>

          </div>

        </div>

        {/* PROFILE FORM */}

        <div className="profileCard">

          <h2>
            Edit Profile 👤
          </h2>

          <div className="inputGrid">

            <input
              type="text"

              placeholder="Full Name"

              value={name}

              onChange={(e)=>
                setName(
                  e.target.value
                )
              }
            />

            <input
              type="text"

              placeholder="Mobile Number"

              value={mobile}

              onChange={(e)=>
                setMobile(
                  e.target.value
                )
              }
            />

            <input
              type="text"

              placeholder="Semester"

              value={semester}

              onChange={(e)=>
                setSemester(
                  e.target.value
                )
              }
            />

            <input
              type="text"

              placeholder="Academic Year"

              value={year}

              onChange={(e)=>
                setYear(
                  e.target.value
                )
              }
            />

          </div>

          <button
            className="saveBtn"

            onClick={saveProfile}
          >
            Save Profile
          </button>

        </div>

        {/* AI ACTIVITY */}

        <div className="profileCard">

          <h2>
            AI Activity 🤖
          </h2>

          <div className="activityGrid">

            <div className="activityBox">

              <h3>
                120+
              </h3>

              <p>
                AI Questions
              </p>

            </div>

            <div className="activityBox">

              <h3>
                45+
              </h3>

              <p>
                Notes Generated
              </p>

            </div>

            <div className="activityBox">

              <h3>
                80+
              </h3>

              <p>
                Videos Watched
              </p>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Profile;