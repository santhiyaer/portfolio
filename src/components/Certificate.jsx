import React, { useEffect, useState } from "react";
import {
  FaBriefcase,
  FaChalkboardTeacher,
  FaCertificate,
  FaTimes,
  FaAward,
} from "react-icons/fa";
import { GrAchievement } from "react-icons/gr";

import i1 from "../assets/i1.jpg";
import i2 from "../assets/i2.jpg";

import w1 from "../assets/w1.jpg";
import w2 from "../assets/w2.jpg";
import w3 from "../assets/w3.jpg";
import w4 from "../assets/w4.jpg";
import w5 from "../assets/w5.jpg";
import w6 from "../assets/w6.jpeg";
import w7 from "../assets/w7.jpeg";
import w8 from "../assets/w8.jpeg";
import w9 from "../assets/w9.jpeg";

import c1 from "../assets/c1.jpg";
import c2 from "../assets/c2.jpg";
import c3 from "../assets/c3.jpg";
import c4 from "../assets/c4.jpeg";
import c5 from "../assets/c5.jpg";
import c6 from "../assets/c6.jpg";
import c7 from "../assets/c7.jpg";
import c8 from "../assets/c8.jpg";
import c9 from "../assets/c9.jpg";
import c10 from "../assets/c10.png";
import c11 from "../assets/c11.jpg";
import c12 from "../assets/c12.jpg";

import a1 from "../assets/a1.jpg";
import a2 from "../assets/a2.jpg";
import a3 from "../assets/a3.jpg";
import a4 from "../assets/a4.jpg";
import a5 from "../assets/a5.jpg";
import a6 from "../assets/a6.jpg";

const FEATURED_CERTIFICATIONS = [
  {
    title: "C, C++, Python with Data Science & Java",
    issuer: "Certified by Code Galatta",
  },
  {
    title: "Data Analytics Job Simulation",
    issuer: "Certified by Deloitte, Forage",
  },
];

const CATEGORIES = [
  {
    key: "internships",
    title: "Internships",
    modalTitle: "Internship Certificates",
    icon: <FaBriefcase className="cert-icon" />,
    images: [i1, i2],
  },
  {
    key: "workshops",
    title: "Workshops",
    modalTitle: "Workshops, Paper Presentation & Technical Events",
    icon: <FaChalkboardTeacher className="cert-icon" />,
    images: [w1, w2, w3, w4, w5, w6, w7, w8, w9],
  },
  {
    key: "certifications",
    title: "Certification Courses",
    modalTitle: "Certification Courses",
    icon: <FaCertificate className="cert-icon" />,
    images: [c1, c2, c3, c4, c5, c6, c7, c8, c9, c10, c11, c12],
  },
  {
    key: "achievements",
    title: "Achievements",
    modalTitle: "Achievements & Awards",
    icon: <GrAchievement className="cert-icon" />,
    images: [a1, a2, a3, a4, a5, a6],
  },
];

export default function Certificates() {
  const [activeKey, setActiveKey] = useState(null);
  const [zoomedImg, setZoomedImg] = useState(null);

  const activeCategory = CATEGORIES.find((cat) => cat.key === activeKey) || null;

  useEffect(() => {
    if (!activeKey && !zoomedImg) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        if (zoomedImg) {
          setZoomedImg(null);
        } else {
          setActiveKey(null);
        }
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeKey, zoomedImg]);

  return (
    <section className="certification-section section-card" id="certificate">
      <div className="section-header">
        <span className="section-eyebrow">Credentials</span>
        <h2 className="section-title">Certifications &amp; Achievements</h2>
      </div>

      <div className="featured-certs">
        {FEATURED_CERTIFICATIONS.map((cert) => (
          <div className="featured-cert-item" key={cert.title}>
            <span className="featured-cert-icon" aria-hidden="true">
              <FaAward />
            </span>
            <div>
              <h3>{cert.title}</h3>
              <p>{cert.issuer}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="cert-stats">
        {CATEGORIES.map((category) => (
          <button
            key={category.key}
            type="button"
            className="cert-card"
            onClick={() => setActiveKey(category.key)}
          >
            {category.icon}
            <h3>{category.images.length}</h3>
            <p>{category.title}</p>
            <span className="cert-hint">View certificates</span>
          </button>
        ))}
      </div>

      {activeCategory && (
        <div
          className="modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-label={activeCategory.modalTitle}
          onClick={() => setActiveKey(null)}
        >
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{activeCategory.modalTitle}</h3>
              <button
                type="button"
                className="modal-close"
                aria-label="Close gallery"
                onClick={() => setActiveKey(null)}
              >
                <FaTimes />
              </button>
            </div>

            <div className="modal-tabs" role="tablist" aria-label="Certificate categories">
              {CATEGORIES.map((category) => (
                <button
                  key={category.key}
                  type="button"
                  role="tab"
                  aria-selected={category.key === activeKey}
                  className={`modal-tab ${category.key === activeKey ? "active" : ""}`}
                  onClick={() => setActiveKey(category.key)}
                >
                  {category.title} ({category.images.length})
                </button>
              ))}
            </div>

            <div className="modal-grid">
              {activeCategory.images.map((src, idx) => (
                <div
                  key={`${activeCategory.key}-${idx}`}
                  className="modal-image-card"
                  onClick={() => setZoomedImg(src)}
                >
                  <img
                    src={src}
                    alt={`${activeCategory.title} certificate ${idx + 1}`}
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {zoomedImg && (
        <div
          className="lightbox-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Certificate preview"
          onClick={() => setZoomedImg(null)}
        >
          <button
            type="button"
            className="lightbox-close"
            aria-label="Close preview"
            onClick={() => setZoomedImg(null)}
          >
            <FaTimes />
          </button>
          <img
            src={zoomedImg}
            alt="Zoomed certificate"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
}
