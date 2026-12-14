import React from "react";
import { MdEmail, MdPhone, MdLocationOn } from "react-icons/md";
import { FaLinkedin, FaGithub } from "react-icons/fa";

const HIGHLIGHTS = [
  { value: "1+ Year", label: "Software Engineering Experience" },
  { value: "4+", label: "Full-Stack & AI/IoT Projects" },
  { value: "2", label: "Research Publications" },
  { value: "29", label: "Verified Certificates & Awards" },
];

export default function About() {
  return (
    <section id="about" className="about section-card">
      <div className="section-header">
        <span className="section-eyebrow">Profile</span>
        <h2 className="section-title">About Me</h2>
      </div>

      <p className="about-description">
        Software Engineer with 1 year of experience in web and mobile
        application development. Skilled in Flutter, React.js, Dart, and
        database management using MySQL, PostgreSQL, and SQLite. Experienced in
        developing responsive applications, implementing application features,
        optimizing development workflows, and solving technical challenges.
        Leverages AI-powered tools such as Claude to accelerate development and
        improve productivity, with a strong focus on delivering scalable and
        efficient solutions.
      </p>

      <div className="stats-grid">
        {HIGHLIGHTS.map((item) => (
          <div className="stat-box" key={item.label}>
            <strong>{item.value}</strong>
            <span>{item.label}</span>
          </div>
        ))}
      </div>

      <div className="about-contact-row">
        <a
          href="mailto:santhiyakanniyappan2004@gmail.com"
          className="about-contact-item"
        >
          <MdEmail />
          <span>santhiyakanniyappan2004@gmail.com</span>
        </a>

        <a href="tel:+919363187749" className="about-contact-item">
          <MdPhone />
          <span>+91 936 318 7749</span>
        </a>

        <span className="about-contact-item">
          <MdLocationOn />
          <span>Karur, India</span>
        </span>

        <a
          href="https://www.linkedin.com/in/santhiya-kanniyappan-b18077286/"
          target="_blank"
          rel="noopener noreferrer"
          className="about-contact-item"
        >
          <FaLinkedin />
          <span>LinkedIn</span>
        </a>

        <a
          href="https://github.com/santhiyaer"
          target="_blank"
          rel="noopener noreferrer"
          className="about-contact-item"
        >
          <FaGithub />
          <span>github.com/santhiyaer</span>
        </a>
      </div>
    </section>
  );
}
