import React from "react";
import { FaGraduationCap } from "react-icons/fa";

const EDUCATION_LIST = [
  {
    degree: "B.E. in Computer Science and Engineering",
    institution: "Chettinad College of Engineering & Technology, Karur",
    duration: "2021 - 2025",
    score: "8.3 CGPA",
  },
  {
    degree: "Higher Secondary (12th / HSC)",
    institution: "Bharani Park Matric Higher Secondary School, Vennaimalai",
    duration: "2021",
    score: "88%",
  },
  {
    degree: "Secondary School (10th / SSLC)",
    institution: "Vivekanandha Matric Higher Secondary School, Karur",
    duration: "2019",
    score: "84%",
  },
];

export default function Education() {
  return (
    <section id="education" className="education-section section-card">
      <div className="section-header">
        <span className="section-eyebrow">Academic Background</span>
        <h2 className="section-title">Education</h2>
      </div>

      <div className="education-list">
        {EDUCATION_LIST.map((item) => (
          <article className="edu-item" key={item.degree}>
            <div className="edu-icon" aria-hidden="true">
              <FaGraduationCap />
            </div>
            <div className="edu-body">
              <div className="edu-top">
                <h3>{item.degree}</h3>
                <span className="badge badge-accent">{item.score}</span>
              </div>
              <p>{item.institution}</p>
              <span className="edu-duration">{item.duration}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
