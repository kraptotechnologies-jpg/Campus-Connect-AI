// ================= VIDEOS.JS =================

import React, { useState } from "react";

import { useNavigate } from "react-router-dom";

import videos from "../data/videosData";

import "./Videos.css";

function Videos() {

  const navigate = useNavigate();

  const [selectedSem, setSelectedSem] = useState(1);

  const semVideos =
    videos[`sem${selectedSem}`] || [];

  return (

    <div className="videosPage">

      {/* TOP HEADER */}

      <div className="videosTop">

        <h1 className="videosTitle">
          Top Learning Videos 🎥
        </h1>

        {/* SEM BUTTONS */}

        <div className="semButtons">

          {[1,2,3,4,5,6].map((sem) => (

            <button

              key={sem}

              className={
                selectedSem === sem
                ? "semBtn activeSem"
                : "semBtn"
              }

              onClick={() =>
                setSelectedSem(sem)
              }
            >
              Semester {sem}
            </button>

          ))}

        </div>

      </div>

      {/* VIDEOS GRID */}

      <div className="videosGrid">

        {

          semVideos.map((video, index) => (

            <div

              key={index}

              className="videoCard"

              onClick={() =>

                navigate("/video-player", {
                  state: video
                })

              }
            >

              <img
                src={video.thumbnail}
                alt={video.title}
                className="videoThumbnail"
              />

              <div className="videoInfo">

                <h2>
                  {video.title}
                </h2>

                <p>
                  {video.subject}
                </p>

              </div>

            </div>

          ))

        }

      </div>

    </div>

  );
}

export default Videos;