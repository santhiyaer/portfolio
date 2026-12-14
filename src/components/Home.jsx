import React, { useState, useEffect } from "react";
import { FaMapMarkerAlt, FaArrowRight } from "react-icons/fa";
import profilePic from "../../pic.png";

const ROLES = [
  "Software Engineer",
  "Flutter & React.js Developer",
  "Full-Stack Web & Mobile Developer",
];

export default function Home() {
  const [index, setIndex] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    let timeoutId;
    const interval = setInterval(() => {
      setFade(false);
      timeoutId = setTimeout(() => {
        setIndex((prev) => (prev + 1) % ROLES.length);
        setFade(true);
      }, 250);
    }, 3000);

    return () => {
      clearInterval(interval);
      clearTimeout(timeoutId);
    };
  }, []);

  return (
    <section id="home" className="home section-card hero-card">
      <div className="home-content">
        <div className="home-text">
          <div className="hero-pill">
            <span className="status-dot" aria-hidden="true" />
            <span>Software Engineer • 1 Year Experience</span>
          </div>

          <h1>
            Hi, I&apos;m <span className="highlight">Santhiya K</span>
          </h1>

          <h2
            className="hero-role"
            style={{
              opacity: fade ? 1 : 0,
              transition: "opacity 0.25s ease-in-out",
            }}
          >
            {ROLES[index]}
          </h2>

          <p className="hero-summary">
            Building scalable, responsive web and mobile applications with{" "}
            <strong>Flutter</strong>, <strong>React.js</strong>,{" "}
            <strong>Dart</strong>, <strong>Node.js</strong>, and relational
            databases (<strong>MySQL</strong>, <strong>PostgreSQL</strong>,{" "}
            <strong>SQLite</strong>).
          </p>

          <div className="hero-location">
            <FaMapMarkerAlt />
            <span>Karur, Tamil Nadu, India</span>
          </div>

          <div className="home-actions">
            <a href="#experience" className="btn">
              <span>View Experience</span>
              <FaArrowRight />
            </a>
            <a href="#projects" className="btn btn-secondary">
              Explore Projects
            </a>
            <a href="#contact" className="btn btn-ghost">
              Contact Me
            </a>
          </div>
        </div>

        <div className="home-image">
          <img
            src={profilePic}
            alt="Santhiya K"
            className="profile-photo"
          />
        </div>
      </div>
    </section>
  );
}
