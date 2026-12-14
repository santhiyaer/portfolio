import React from "react";
import { FaExternalLinkAlt } from "react-icons/fa";

const PROJECTS = [
  {
    title:
      "Multi-Modal CNN based Stroke Detection from CT Images and Clinical Data",
    description:
      "Integrates CT images and patient clinical data to improve stroke prediction. A CNN extracts image features while ML models analyze key clinical variables such as blood pressure, glucose, and age—enhancing accuracy beyond traditional CNN-only approaches.",
    tags: ["Python", "CNN", "Machine Learning", "Healthcare AI"],
    link: "https://github.com/santhiyaer/Brain-stroke.git",
    label: "View Repository",
  },
  {
    title:
      "Smart Stock Tracker using IoT - Real-Time Stock Updates & Priority Messaging",
    description:
      "Developed an IoT-based Ration Shop Stock Tracker using Python, OpenCV, TensorFlow, and Twilio API for automated real-time stock monitoring. Integrated AI-powered image processing and SMS alerts for timely beneficiary communication.",
    tags: ["Python", "OpenCV", "TensorFlow", "Twilio API", "IoT"],
    link: "https://github.com/santhiyaer/smart-ration.git",
    label: "View Repository",
  },
  {
    title: "Rural Youth Career Guidance Website",
    description:
      "Developed a dynamic web platform using HTML, CSS, JavaScript, PHP, and MySQL with an intuitive UI/UX design. Features Rural Career Information Centers, career exploration tools, online learning modules, and mentorship support.",
    tags: ["HTML5", "CSS3", "JavaScript", "PHP", "MySQL"],
    link: "https://github.com/santhiyaer/Rural-youth-career-guidance.git",
    label: "View Repository",
  },
  {
    title: "Personal Portfolio Website",
    description:
      "Developed a responsive personal portfolio using React.js and Vite featuring a clean sidebar layout, interactive experience timeline, research publications, categorized skills, and a certificate gallery modal.",
    tags: ["React.js", "Vite", "CSS3", "EmailJS"],
    link: "https://santhiyaer.github.io/portfolio",
    label: "Live Site",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="projects section-card">
      <div className="section-header">
        <span className="section-eyebrow">Selected Work</span>
        <h2 className="section-title">Projects</h2>
      </div>

      <div className="project-grid">
        {PROJECTS.map((project) => (
          <article className="project-card" key={project.title}>
            <div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
            </div>

            <div className="project-footer">
              <div className="project-tags">
                {project.tags.map((tag) => (
                  <span className="skill-chip" key={`${project.title}-${tag}`}>
                    {tag}
                  </span>
                ))}
              </div>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="btn"
              >
                <span>{project.label}</span>
                <FaExternalLinkAlt style={{ fontSize: "0.8rem" }} />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
