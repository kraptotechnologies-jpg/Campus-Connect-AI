// src/pages/Notes.js

import { useState } from "react";

import Sidebar from "../components/Sidebar";

import axios from "axios";

import ReactMarkdown from "react-markdown";

import jsPDF from "jspdf";

import "./Notes.css";

function Notes() {

  const [topic, setTopic] = useState("");

  const [notes, setNotes] = useState("");

  const [loading, setLoading] = useState(false);

  // GENERATE NOTES

  const generateNotes = async () => {

    if (!topic.trim()) return;

    setLoading(true);

    setNotes("");

    try {

      const response = await axios.post(

        "https://openrouter.ai/api/v1/chat/completions",

        {
          model: "openai/gpt-3.5-turbo",

          messages: [

            {
              role: "system",

              content:
                "You are Campus Connect AI Notes Generator for engineering students. Create detailed and exam-oriented notes with headings, bullet points, examples and conclusion.",
            },

            {
              role: "user",

              content:
                `Generate detailed notes on ${topic}`,
            },
          ],
        },

        {
          headers: {

            Authorization:
              "Bearer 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",

            "Content-Type": "application/json",
          },
        }
      );

      setNotes(
        response.data.choices[0].message.content
      );

    } catch (error) {

      console.log(error);

      setNotes(
        "❌ Error generating notes."
      );
    }

    setLoading(false);
  };

  // DOWNLOAD PDF

  const downloadPDF = () => {

    const doc = new jsPDF();

    const pageHeight =
      doc.internal.pageSize.height;

    const margin = 20;

    let y = 20;

    // TITLE

    doc.setFontSize(22);

    doc.text(
      "Campus Connect AI Notes",
      margin,
      y
    );

    y += 15;

    // TOPIC

    doc.setFontSize(16);

    doc.text(
      `Topic: ${topic}`,
      margin,
      y
    );

    y += 20;

    // NOTES

    doc.setFontSize(12);

    const lines =
      doc.splitTextToSize(notes, 170);

    lines.forEach((line) => {

      if (y > pageHeight - 20) {

        doc.addPage();

        y = 20;
      }

      doc.text(line, margin, y);

      y += 8;
    });

    doc.save(`${topic}-notes.pdf`);
  };

  return (

    <div className="notesPage">

      <Sidebar />

      <div className="notesContainer">

        {/* HEADER */}

        <div className="notesHeader">

          <h1>
            AI Notes Generator 📘
          </h1>

          <p>
            Generate Smart Engineering Notes
          </p>

        </div>

        {/* INPUT */}

        <div className="notesInputBox">

          <input
            type="text"

            placeholder="
            Enter topic like AI, DBMS, CN, Java...
            "

            value={topic}

            onChange={(e) =>
              setTopic(e.target.value)
            }
          />

          <button onClick={generateNotes}>
            Generate Notes
          </button>

        </div>

        {/* PDF BUTTON */}

        {notes && (

          <div className="pdfBtnBox">

            <button
              className="pdfBtn"

              onClick={downloadPDF}
            >
              Download PDF 📄
            </button>

          </div>

        )}

        {/* OUTPUT */}

        <div className="notesOutput">

          {loading ? (

            <div className="loadingBox">
              AI is generating notes...
            </div>

          ) : (

            <ReactMarkdown>
              {notes}
            </ReactMarkdown>

          )}

        </div>

      </div>

    </div>
  );
}

export default Notes;