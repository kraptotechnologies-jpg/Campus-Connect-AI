// src/components/Cards.js

import "./Cards.css";

import {
  FileText,
  BookOpen,
  BarChart3,
  CalendarDays
} from "lucide-react";

export default function Cards() {

  const data = [

    {
      title:"Generate Notes",
      desc:"AI powered notes in seconds",
      icon:<FileText />
    },

    {
      title:"Previous Years Paper",
      desc:"Access last 5 years question papers",
      icon:<BookOpen />
    },

    {
      title:"Study Analyser",
      desc:"Analyse your study performance",
      icon:<BarChart3 />
    },

    {
      title:"Attendance",
      desc:"Track and monitor attendance",
      icon:<CalendarDays />
    }

  ];

  return (

    <div className="cards-grid">

      {data.map((item,i)=>(

        <div
          className="card glass"
          key={i}
        >

          <div className="card-icon">

            {item.icon}

          </div>

          <div>

            <h3>
              {item.title}
            </h3>

            <p>
              {item.desc}
            </p>

          </div>

        </div>

      ))}

    </div>

  );
}