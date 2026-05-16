import { useLocation } from "react-router-dom";

import Sidebar from "../components/Sidebar";

function VideoPlayer() {

  const location = useLocation();

  const video = location.state;

  // IF NO VIDEO

  if (!video) {

    return (

      <div
        style={{
          background:"#040816",
          color:"white",
          height:"100vh",
          display:"flex",
          justifyContent:"center",
          alignItems:"center",
          fontSize:"30px",
          fontWeight:"bold"
        }}
      >
        No Video Selected
      </div>

    );
  }

  // PLAYLIST ID FIX

  const playlistId =
    video.url
      .split("list=")[1]
      ?.split("&")[0];

  // EMBED URL

  const embedUrl =
    `https://www.youtube.com/embed/videoseries?list=${playlistId}`;

  return (

    <div
      style={{
        background:"#040816",
        minHeight:"100vh"
      }}
    >

      {/* SIDEBAR */}

      <Sidebar />

      {/* MAIN */}

      <div
        style={{
          marginLeft:"260px",
          padding:"30px",
          color:"white",
          minHeight:"100vh"
        }}
      >

        {/* TITLE */}

        <h1
          style={{
            fontSize:"42px",
            fontWeight:"700",
            marginBottom:"10px"
          }}
        >
          {video.title}
        </h1>

        {/* SUBJECT */}

        <p
          style={{
            color:"#9ca3af",
            fontSize:"18px",
            marginBottom:"25px"
          }}
        >
          {video.subject}
        </p>

        {/* VIDEO BOX */}

        <div
          style={{
            width:"100%",
            background:"#0b1020",
            padding:"12px",
            borderRadius:"24px",
            overflow:"hidden",
            boxShadow:
            "0 0 30px rgba(99,102,241,0.2)"
          }}
        >

          <iframe

            width="100%"
            height="720"

            src={embedUrl}

            title="YouTube Playlist Player"

            frameBorder="0"

            allow="
            accelerometer;
            autoplay;
            clipboard-write;
            encrypted-media;
            gyroscope;
            picture-in-picture
            "

            allowFullScreen

            style={{
              borderRadius:"20px"
            }}

          ></iframe>

        </div>

      </div>

    </div>

  );
}

export default VideoPlayer;