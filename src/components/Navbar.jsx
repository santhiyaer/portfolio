import React, { useEffect, useState } from "react";
import { IoMdHome } from "react-icons/io";
import { BsFillPersonFill } from "react-icons/bs";
import { IoSchool } from "react-icons/io5";
import {
  FaLaptopCode,
  FaPhoneAlt,
  FaBars,
  FaTimes,
  FaBriefcase,
  FaBookOpen,
} from "react-icons/fa";
import { FaFolderOpen } from "react-icons/fa6";
import { PiCertificateFill } from "react-icons/pi";

const sections = [
  { id: "home", label: "Home", icon: <IoMdHome /> },
  { id: "about", label: "About", icon: <BsFillPersonFill /> },
  { id: "experience", label: "Experience", icon: <FaBriefcase /> },
  { id: "skills", label: "Skills", icon: <FaLaptopCode /> },
  { id: "projects", label: "Projects", icon: <FaFolderOpen /> },
  { id: "publications", label: "Publications", icon: <FaBookOpen /> },
  { id: "education", label: "Education", icon: <IoSchool /> },
  { id: "certificate", label: "Certificates", icon: <PiCertificateFill /> },
  { id: "contact", label: "Contact", icon: <FaPhoneAlt /> },
];

export default function Sidebar() {
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        root: null,
        rootMargin: "-35% 0px -55% 0px",
        threshold: 0,
      }
    );

    sections.forEach((section) => {
      const element = document.getElementById(section.id);
      if (element) observer.observe(element);
    });

    return () => {
      sections.forEach((section) => {
        const element = document.getElementById(section.id);
        if (element) observer.unobserve(element);
      });
    };
  }, []);

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <h2>Santhiya K</h2>
          <p>SOFTWARE ENGINEER</p>
        </div>
        <button
          type="button"
          className="menu-toggle"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      <nav className={`nav-links ${menuOpen ? "open" : ""}`} aria-label="Primary navigation">
        {sections.map((section) => (
          <a
            key={section.id}
            href={`#${section.id}`}
            className={`nav-item ${activeSection === section.id ? "active" : ""}`}
            onClick={() => setMenuOpen(false)}
          >
            <span className="icon">{section.icon}</span>
            <span>{section.label}</span>
          </a>
        ))}
      </nav>
    </aside>
  );
}
