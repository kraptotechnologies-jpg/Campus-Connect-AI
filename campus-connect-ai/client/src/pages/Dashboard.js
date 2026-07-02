import "./Dashboard.css";
import Sidebar from "../components/Sidebar";
import videos from "../data/videosData";

import {
  CircularProgressbar,
  buildStyles,
} from "react-circular-progressbar";

import "react-circular-progressbar/dist/styles.css";

import {
  FaBookOpen,
  FaFileAlt,
  FaChartLine,
  FaCalendarCheck,
  FaBell,
  FaCog,
  FaRobot,
  FaPlay
} from "react-icons/fa";

import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Dashboard() {

  const navigate = useNavigate();

  const [question, setQuestion] =
    useState("");

  const [showNotifications,
  setShowNotifications] =
    useState(false);

  const notifications = [

    {
      id: 1,
      text:
        "📚 Today complete AI Unit 3"
    },

    {
      id: 2,
      text:
        "🎥 You watched 50% of DBMS video. Complete it now."
    },

    {
      id: 3,
      text:
        "📝 Generate notes for Operating System"
    },

    {
      id: 4,
      text:
        "🔥 Daily study streak is activen"
    }

  ];

  const userName =
    localStorage.getItem("userName")
    || "Student";

  return (

    <div className="dashboardLayout">

      {/* SIDEBAR */}

      <Sidebar />

      {/* MAIN CONTENT */}

      <div className="dashboardContent">

        {/* TOP HEADER */}

        <div className="topHeader">

          <div></div>

          <div className="topIcons">

            {/* NOTIFICATION */}

            <div
              className="iconBox"

              onClick={() =>
                setShowNotifications(
                  !showNotifications
                )
              }

              style={{
                cursor: "pointer",
                position: "relative"
              }}
            >

              <FaBell />

              <div className="notificationDot"></div>

              {showNotifications && (

                <div className="notificationBox">

                  <h3>
                    Notifications 🔔
                  </h3>

                  {notifications.map((item) => (

                    <div
                      key={item.id}

                      className="notificationItem"
                    >

                      {item.text}

                    </div>

                  ))}

                </div>

              )}

            </div>

            {/* SETTINGS */}

            <div
              className="iconBox"

              onClick={() =>
                navigate("/settings")
              }

              style={{
                cursor: "pointer"
              }}
            >

              <FaCog />

            </div>

            {/* PROFILE */}

            <div
              className="profileTop"

              onClick={() =>
                navigate("/profile")
              }

              style={{
                cursor: "pointer"
              }}
            >

              <div className="profileAvatar">

                {
                  localStorage.getItem(
                    "profileName"
                  )?.charAt(0)
                  || userName.charAt(0)
                }

              </div>

              <div className="profileInfo">

                <h4>

                  {
                    localStorage.getItem(
                      "profileName"
                    )
                    || userName
                  }

                </h4>

                <p>

                  {
                    localStorage.getItem(
                      "profileSemester"
                    )
                    || "Student"
                  }

                </p>

              </div>

            </div>

          </div>

        </div>

        {/* TOP BANNER */}

        <div className="topBanner">

          <div className="bannerLeft">

            <h1>
              Welcome Back,
              {" "}
              {userName}
              👋
            </h1>

            <p>
              Campus Connect AI
            </p>

          </div>

          {/* AI RING */}

          <div className="bannerRingWrapper">

            <div className="bannerRing"></div>

            <div className="bannerCircle">

              <span>
                AI
              </span>

            </div>

          </div>

        </div>

        {/* AI BOX */}

        <div className="aiBox">

          <div className="aiLeft">

            <div>

              <h2>
                AI Doubt Solver ✨
              </h2>

              <p>
                Get answers instantly.
              </p>

            </div>

            <div className="searchBox">

              <input
                type="text"

                placeholder="Ask your question..."

                value={question}

                onChange={(e) =>
                  setQuestion(
                    e.target.value
                  )
                }
              />

              <button
                onClick={() =>
                  navigate(
                    "/ask-ai",
                    {
                      state: {
                        question
                      }
                    }
                  )
                }
              >

                Ask AI

              </button>

            </div>

          </div>

          {/* ROBOT */}

          <div className="robotBox">

            <div className="robotCircle">

              <FaRobot />

            </div>

          </div>

        </div>

        {/* CARDS */}

        <div className="cardsGrid">

          {/* NOTES */}

          <div
            className="card"

            onClick={() =>
              navigate("/notes")
            }
          >

            <div className="cardIcon purple">

              <FaBookOpen />

            </div>

            <div>

              <h3>
                Generate Notes
              </h3>

              <p>
                AI Powered Notes
              </p>

            </div>

          </div>

          {/* PAPERS */}

          <div
            className="card"

            onClick={() =>
              navigate("/papers")
            }
          >

            <div className="cardIcon blue">

              <FaFileAlt />

            </div>

            <div>

              <h3>
                Previous Papers
              </h3>

              <p>
                Access last 5 years papers
              </p>

            </div>

          </div>

          {/* ANALYSER */}

          <div
            className="card"

            onClick={() =>
              navigate("/study-analyser")
            }
          >

            <div className="cardIcon green">

              <FaChartLine />

            </div>

            <div>

              <h3>
                Study Analyser
              </h3>

              <p>
                Track your performance
              </p>

            </div>

          </div>

          {/* ATTENDANCE */}

          <div
            className="card"

            onClick={() =>
              navigate("/attendance")
            }
          >

            <div className="cardIcon orange">

              <FaCalendarCheck />

            </div>

            <div>

              <h3>
                Attendance
              </h3>

              <p>
                Monitor your attendance
              </p>

            </div>

          </div>

        </div>

        {/* PROGRESS */}

        <div className="progressSection">

          <div className="progressCard">

            <div className="progressCircle">

              <CircularProgressbar
                value={78}
                text={"78%"}

                styles={buildStyles({
                  pathColor: "#7c3aed",
                  textColor: "#fff",
                  trailColor: "#111827",
                })}
              />

            </div>

            <div>

              <h2>
                Study Overview
              </h2>

              <p>
                Total Study Hours : 45 hrs
              </p>

              <p>
                Subjects Covered : 8/10
              </p>

            </div>

          </div>

        </div>

        {/* VIDEOS */}

        <div className="videoSection">

          <div className="sectionHeader">

            <h2>
              Top Learning Videos 🎥
            </h2>

            <button
              onClick={() =>
                navigate("/videos")
              }
            >
              View All
            </button>

          </div>

          <div className="videoGrid">

            {videos.sem1
              .slice(0, 4)
              .map((video, index) => (

              <div
                key={index}

                className="videoCard"

                onClick={() =>
                  navigate(
                    "/video-player",
                    {
                      state: video,
                    }
                  )
                }
              >

                <img
                  src={video.thumbnail}
                  alt="thumbnail"
                />

                <div className="playBtn">

                  <FaPlay />

                </div>

                <div className="videoInfo">

                  <h3>
                    {video.title}
                  </h3>

                  <p>
                    {video.subject}
                  </p>

                </div>

              </div>

            ))}

          </div>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;