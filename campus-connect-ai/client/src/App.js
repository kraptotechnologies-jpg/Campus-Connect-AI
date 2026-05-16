// src/App.js

import "./App.css";

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

/* COMPONENTS */

import Splash from "./components/Splash";
import Videos from "./components/Videos";

/* PAGES */

import Login from "./components/Login";
import Dashboard from "./pages/Dashboard";
import AskAI from "./pages/AskAI";
import Notes from "./pages/Notes";
import Papers from "./pages/Papers";
import Attendance from "./pages/Attendance";
import StudyAnalyser from "./pages/StudyAnalyser";
import VideoPlayer from "./pages/VideoPlayer";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";

function App() {

  return (

    <BrowserRouter>

      <Routes>

        {/* SPLASH */}

        <Route
          path="/"
          element={<Splash />}
        />

        {/* LOGIN */}

        <Route
          path="/login"
          element={<Login />}
        />

        {/* DASHBOARD */}

        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        {/* ASK AI */}

        <Route
          path="/ask-ai"
          element={<AskAI />}
        />

        {/* NOTES */}

        <Route
          path="/notes"
          element={<Notes />}
        />

        {/* PAPERS */}

        <Route
          path="/papers"
          element={<Papers />}
        />

        {/* ATTENDANCE */}

        <Route
          path="/attendance"
          element={<Attendance />}
        />

        {/* STUDY ANALYSER */}

        <Route
          path="/study-analyser"
          element={<StudyAnalyser />}
        />

        {/* VIDEOS */}

        <Route
          path="/videos"
          element={<Videos />}
        />

        {/* VIDEO PLAYER */}

        <Route
          path="/video-player"
          element={<VideoPlayer />}
        />

        {/* PROFILE */}

        <Route
          path="/profile"
          element={<Profile />}
        />

        {/* SETTINGS */}

        <Route
          path="/settings"
          element={<Settings />}
        />

        {/* DEFAULT */}

        <Route
          path="*"
          element={<Navigate to="/" />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;