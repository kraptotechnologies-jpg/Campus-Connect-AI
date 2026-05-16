import React, { useEffect, useState } from "react";

import "./Attendance.css";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

import { auth, db } from "../firebase";

import { doc, getDoc } from "firebase/firestore";

const Attendance = () => {
  const [studentData, setStudentData] = useState(null);

  useEffect(() => {
    const fetchStudent = async () => {
      try {
        const user = auth.currentUser;

        if (!user) return;

        const docRef = doc(db, "students", user.uid);

        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          setStudentData(docSnap.data());
        }
      } catch (error) {
        console.log(error);
      }
    };

    fetchStudent();
  }, []);

  const attendance = studentData?.attendance || [];

  const totalClasses = 120;

  const present = attendance.length;

  const absent = totalClasses - present;

  const attendancePercentage =
    totalClasses > 0
      ? ((present / totalClasses) * 100).toFixed(0)
      : 0;

  const chartData = [
    { week: "Week 1", attendance: 75 },
    { week: "Week 2", attendance: 80 },
    { week: "Week 3", attendance: 82 },
    { week: "Week 4", attendance: attendancePercentage },
  ];

  return (
    <div className="attendance-page">

      <h1 className="attendance-heading">
        Attendance AI Tracker 📅
      </h1>

      <p className="attendance-subtitle">
        Student : {studentData?.name || "Loading..."}
      </p>

      <div className="attendance-graph-card">

        <h2>Attendance Performance</h2>

        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>
            <XAxis dataKey="week" stroke="#aaa" />
            <YAxis stroke="#aaa" />
            <Tooltip />

            <Line
              type="monotone"
              dataKey="attendance"
              stroke="#8b5cf6"
              strokeWidth={4}
            />
          </LineChart>
        </ResponsiveContainer>

      </div>

      <div className="attendance-bottom">

        <div className="attendance-card">

          <div className="attendance-circle">
            {attendancePercentage}%
          </div>

          <div>

            <h2>Current Attendance</h2>

            <p>Total Classes : {totalClasses}</p>

            <p>Present : {present}</p>

            <p>Absent : {absent}</p>

          </div>

        </div>

        <div className="prediction-card">

          <h2>AI Prediction 🤖</h2>

          <p>
            {attendancePercentage >= 75
              ? "Great! Your attendance is above required percentage."
              : "Warning! Your attendance may fall below required percentage."}
          </p>

        </div>

      </div>

    </div>
  );
};

export default Attendance;