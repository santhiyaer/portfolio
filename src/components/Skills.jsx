import React from "react";
import {
  FaCode,
  FaMobileAlt,
  FaDatabase,
  FaRobot,
  FaUsers,
} from "react-icons/fa";

const SKILL_GROUPS = [
  {
    category: "Languages",
    icon: <FaCode />,
    items: ["Dart", "JavaScript", "PHP", "Java", "Python", "C"],
  },
  {
    category: "Mobile & Front-End",
    icon: <FaMobileAlt />,
    items: ["Flutter", "React.js", "HTML5", "CSS3", "Responsive Design"],
  },
  {
    category: "Back-End & Databases",
    icon: <FaDatabase />,
    items: ["Node.js", "MongoDB", "MySQL", "PostgreSQL", "SQLite", "PHP"],
  },
  {
    category: "AI & Engineering Workflow",
    icon: <FaRobot />,
    items: [
      "AI-Assisted Development (Claude)",
      "Workflow Optimization",
      "Git & GitHub",
      "Vite",
    ],
  },
  {
    category: "Soft Skills",
    icon: <FaUsers />,
    items: [
      "Adaptive Learning",
      "Collaborative Leadership",
      "Problem Solving",
      "Empathetic Communication",
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="skills-section section-card">
      <div className="section-header">
        <span className="section-eyebrow">Technical Stack</span>
        <h2 className="section-title">Skills &amp; Capabilities</h2>
      </div>

      <div className="skill-groups-grid">
        {SKILL_GROUPS.map((group) => (
          <div className="skill-group-card" key={group.category}>
            <div className="skill-group-header">
              <span className="skill-group-icon" aria-hidden="true">
                {group.icon}
              </span>
              <h3>{group.category}</h3>
            </div>
            <div className="skill-chips">
              {group.items.map((item) => (
                <span className="skill-chip" key={`${group.category}-${item}`}>
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
