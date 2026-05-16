// src/pages/Papers.js

import "./Papers.css";

import Sidebar from "../components/Sidebar";

import papersData from "../data/papersData";

function Papers() {

  return (

    <div className="papersLayout">

      {/* SIDEBAR */}

      <Sidebar />

      {/* PAGE */}

      <div className="papersPage">

        <h1 className="pageTitle">

          Previous Year Papers 📚

        </h1>

        {

          Object.entries(papersData)
          .map(([semester,papers]) => (

            <div
              key={semester}

              className="semesterSection"
            >

              {/* SEM TITLE */}

              <h2 className="semesterTitle">

                {semester.toUpperCase()}

              </h2>

              {/* GRID */}

              <div className="papersGrid">

                {

                  papers.map((paper,index)=>(

                    <div
                      className="paperCard"
                      key={index}
                    >

                      {/* SUBJECT */}

                      <div>

                        <h2>

                          {paper.subject}

                        </h2>

                        {/* YEAR */}

                        <p className="paperYear">

                          Year :
                          {" "}
                          {paper.year}

                        </p>

                        {/* SEM */}

                        <p className="paperSem">

                          {semester.toUpperCase()}

                        </p>

                      </div>

                      {/* DOWNLOAD BUTTON */}

                      <a
                        href={paper.pdf}

                        download

                        target="_blank"

                        rel="noreferrer"

                        className="downloadBtn"
                      >

                        Download PDF

                      </a>

                    </div>

                  ))
                }

              </div>

            </div>

          ))
        }

      </div>

    </div>

  );
}

export default Papers;