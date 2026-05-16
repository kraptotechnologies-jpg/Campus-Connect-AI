// FULL PROFESSIONAL StudyAnalyser.js

import React, { useEffect, useState } from "react";
import "./StudyAnalyser.css";

const semesterSubjects = {

  1: [
    "Applied Chemistry",
    "Applied Physics 1",
    "Mathematics 1",
    "Communication Skills",
    "Engineering Graphics"
  ],

  2: [
    "Applied Physics 2",
    "Mathematics 2",
    "FEEE",
    "Engineering Mechanics",
    "Introduction To IT System"
  ],

  3: [
    "Scripting Language",
    "Computer Programming",
    "Computer System Organization",
    "DSA"
  ],

  4: [
    "Operating System",
    "DBMS",
    "Web Technology",
    "Computer Networks"
  ],

  5: [
    "Software Engineering",
    "Internet Of Things",
    "E Governance",
    "Operation Research",
    "Data Science"
  ],

  6: [
    "FOSS",
    "Mobile Computing",
    "Entrepreneurship",
    "Project Management",
    "Artificial Intelligence"
  ]

};

const StudyAnalyser = () => {

  const [studentName, setStudentName] = useState("");
  const [semester, setSemester] = useState("");
  const [subjects, setSubjects] = useState([]);

  useEffect(() => {

    const user =
      JSON.parse(localStorage.getItem("student"));

    if (user) {

      setStudentName(user.name);
      setSemester(user.semester);

      const semSubjects =
        semesterSubjects[user.semester] || [];

      const generatedSubjects =
        semSubjects.map((subject) => ({

          name: subject,

          progress:
            Math.floor(Math.random() * 30) + 60,

          hours:
            Math.floor(Math.random() * 10) + 2

        }));

      setSubjects(generatedSubjects);

    }

  }, []);

  const weakSubjects =
    subjects.filter((item) => item.progress < 72);

  return (

    <div className="study-page">

      {/* HEADER */}

      <div className="top-header">

        <h1>
          Study AI Analyser 📊
        </h1>

        <div className="student-info">

          <div className="info-box">
            👨‍🎓 Student :
            <span>
              {studentName}
            </span>
          </div>

          <div className="info-box">
            📚 Semester :
            <span>
              {semester}
            </span>
          </div>

        </div>

      </div>

      {/* TOP CARDS */}

      <div className="top-cards">

        <div className="card">

          <h3>Total Study Hours</h3>

          <h1>
            {
              subjects.reduce(
                (acc, item) =>
                  acc + item.hours,
                0
              )
            } hrs
          </h1>

        </div>

        <div className="card">

          <h3>Average Performance</h3>

          <h1>

            {
              subjects.length > 0
                ? Math.floor(

                    subjects.reduce(
                      (acc, item) =>
                        acc + item.progress,
                      0
                    ) / subjects.length

                  )
                : 0
            }%

          </h1>

        </div>

        <div className="card">

          <h3>Total Subjects</h3>

          <h1>
            {subjects.length}
          </h1>

        </div>

      </div>

      {/* AI ANALYSIS */}

      <div className="ai-grid">

        <div className="ai-box red">

          <h2>
            ⚠ Weak Subjects
          </h2>

          {

            weakSubjects.length > 0 ? (

              weakSubjects.map(
                (item, index) => (

                  <p key={index}>
                    {item.name}
                    {" "}
                    needs more focus.
                  </p>

                )
              )

            ) : (

              <p>
                Excellent performance 🚀
              </p>

            )

          }

        </div>

        <div className="ai-box blue">

          <h2>
            🤖 AI Suggestions
          </h2>

          <p>
            Practice coding subjects daily.
          </p>

          <p>
            Revise theory before sleeping.
          </p>

          <p>
            Solve previous year papers.
          </p>

          <p>
            Give extra time to weak subjects.
          </p>

        </div>

      </div>

      {/* SMART TIMETABLE */}

      <div className="main-section">

        <h1 className="section-title">
          📅 AI Smart Time Table
        </h1>

        <div className="time-grid">

          {

            subjects.map((item, index) => (

              <div
                className="time-card"
                key={index}
              >

                <div className="time">

                  {
                    index === 0 &&
                    "7AM - 8AM"
                  }

                  {
                    index === 1 &&
                    "9AM - 10AM"
                  }

                  {
                    index === 2 &&
                    "1PM - 2PM"
                  }

                  {
                    index === 3 &&
                    "4PM - 5PM"
                  }

                  {
                    index === 4 &&
                    "8PM - 9PM"
                  }

                </div>

                <h2>
                  {item.name}
                </h2>

                <p>
                  Daily Study :
                  {" "}
                  {item.hours}
                  hrs
                </p>

                <div
                  className={
                    item.progress < 72
                      ? "priority high"
                      : "priority low"
                  }
                >

                  {
                    item.progress < 72
                      ? "High Priority"
                      : "Normal"
                  }

                </div>

              </div>

            ))

          }

        </div>

      </div>

      {/* SUBJECT PERFORMANCE */}

      <div className="main-section">

        <h1 className="section-title">
          📘 Subject Performance
        </h1>

        <div className="subject-grid">

          {

            subjects.map((item, index) => (

              <div
                className="subject-card"
                key={index}
              >

                <div className="circle">

                  {item.progress}%

                </div>

                <div>

                  <h2>
                    {item.name}
                  </h2>

                  <p>
                    Study Hours :
                    {" "}
                    {item.hours}
                    hrs/week
                  </p>

                </div>

              </div>

            ))

          }

        </div>

      </div>

    </div>

  );
};

export default StudyAnalyser;