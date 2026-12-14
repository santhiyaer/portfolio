import React from "react";
import { FaBriefcase } from "react-icons/fa";

const EXPERIENCES = [
  {
    role: "Software Engineer",
    company: "Lumewise Technology Pvt., Ltd.",
    period: "Jan 2026 - Dec 2026",
    type: "Full-Time",
    highlights: [
      "Developed scalable web and mobile applications using Flutter, Dart, and React.js.",
      "Managed relational and local databases including MySQL, PostgreSQL, and SQLite.",
      "Implemented responsive UI features, optimized development workflows, and resolved technical challenges using AI-assisted tooling.",
    ],
  },
  {
    role: "MERN Stack Intern",
    company: "Zaalima Development",
    period: "Oct 2025 - Dec 2025",
    type: "Internship",
    highlights: [
      "Built full-stack web features with MongoDB, Express, React.js, and Node.js.",
      "Collaborated on REST API integration, responsive front-end views, and database operations.",
    ],
  },
  {
    role: "Web Development Intern",
    company: "Maac Technologies",
    period: "Feb 2025 - Apr 2025",
    type: "Internship",
    highlights: [
      "Designed and implemented responsive web pages using HTML5, CSS3, and JavaScript.",
      "Assisted in testing, debugging, and improving UI consistency across screen sizes.",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="section-card">
      <div className="section-header">
        <span className="section-eyebrow">Career Journey</span>
        <h2 className="section-title">Professional Experience</h2>
      </div>

      <div className="timeline">
        {EXPERIENCES.map((exp) => (
          <article className="timeline-item" key={`${exp.role}-${exp.company}`}>
            <div className="timeline-marker" aria-hidden="true">
              <FaBriefcase />
            </div>
            <div className="timeline-card">
              <div className="timeline-top">
                <div>
                  <h3>{exp.role}</h3>
                  <p className="timeline-company">{exp.company}</p>
                </div>
                <div className="timeline-meta">
                  <span className="badge badge-accent">{exp.type}</span>
                  <span className="timeline-period">{exp.period}</span>
                </div>
              </div>
              <ul className="timeline-list">
                {exp.highlights.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
