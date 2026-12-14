import React from "react";
import { FaBookOpen } from "react-icons/fa";

const PUBLICATIONS = [
  {
    title:
      "Multi-Modal CNN Based Stroke Detection from CT Images and Clinical Data",
    venue:
      "International Conference on Recent Trends in Technology (ICRTT-2k25), Nadar Saraswathi College of Engineering & Technology",
    date: "May 2025",
    type: "Conference Paper",
  },
  {
    title:
      "Advancements in Machine Learning Algorithms: A Comparative Analysis of Single, Ensemble, Hybrid, and Emerging Methods",
    venue:
      "International Journal of Research Publication and Reviews (IJRPR), Vol. 6, Issue 3",
    date: "March 2025",
    type: "Journal Article",
  },
];

export default function Publications() {
  return (
    <section id="publications" className="section-card">
      <div className="section-header">
        <span className="section-eyebrow">Research & Writing</span>
        <h2 className="section-title">Publications</h2>
      </div>

      <div className="publications-grid">
        {PUBLICATIONS.map((pub) => (
          <article className="publication-card" key={pub.title}>
            <div className="publication-top">
              <span className="publication-icon" aria-hidden="true">
                <FaBookOpen />
              </span>
              <div className="publication-badges">
                <span className="badge badge-accent">{pub.type}</span>
                <span className="publication-date">{pub.date}</span>
              </div>
            </div>
            <h3>{pub.title}</h3>
            <p className="publication-venue">{pub.venue}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
