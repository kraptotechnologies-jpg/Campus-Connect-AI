// src/pages/AskAI.js

import { useState } from "react";
import Sidebar from "../components/Sidebar";
import axios from "axios";
import ReactMarkdown from "react-markdown";
import "./AskAI.css";

function AskAI() {

  const [question, setQuestion] = useState("");

  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "👋 Hello Student! I am Campus Connect AI. Ask me anything about engineering subjects, coding, viva, notes, units, AI, DBMS, CN, OS and more.",
    },
  ]);

  const [loading, setLoading] = useState(false);

  const handleAsk = async () => {

    if (!question.trim()) return;

    const userMessage = {
      role: "user",
      content: question,
    };

    setMessages((prev) => [...prev, userMessage]);

    setLoading(true);

    try {

      const response = await axios.post(
        "https://openrouter.ai/api/v1/chat/completions",

        {
          model: "openai/gpt-3.5-turbo",

          messages: [
            {
              role: "system",

              content:
                "You are Campus Connect AI, an intelligent engineering study assistant for Polytechnic and Engineering students.",
            },

            ...messages,

            userMessage,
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

      const aiReply =
        response.data.choices[0].message.content;

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: aiReply,
        },
      ]);

    } catch (error) {

      console.log(error);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "❌ Error fetching AI response.",
        },
      ]);
    }

    setQuestion("");
    setLoading(false);
  };

  return (

    <div className="aiPage">

      <Sidebar />

      <div className="aiContainer">

        <div className="aiHeader">
          <h1>Campus Connect AI 🤖</h1>
          <p>Your Smart Engineering Assistant</p>
        </div>

        <div className="chatBox">

          {messages.map((msg, index) => (

            <div
              key={index}

              className={
                msg.role === "user"
                  ? "userMsg"
                  : "aiMsg"
              }
            >

              <ReactMarkdown>
                {msg.content}
              </ReactMarkdown>

            </div>

          ))}

          {loading && (

            <div className="aiMsg typing">
              Campus Connect AI is typing...
            </div>

          )}

        </div>

        <div className="inputArea">

          <textarea

            placeholder="Ask about AI, DBMS, CN, OS, Coding, Viva, Notes..."

            value={question}

            onChange={(e) =>
              setQuestion(e.target.value)
            }

          />

          <button onClick={handleAsk}>
            Ask AI
          </button>

        </div>

      </div>

    </div>
  );
}

export default AskAI;