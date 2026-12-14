import React from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Publications from "./components/Publications";
import Education from "./components/Education";
import Certificates from "./components/Certificate";
import Contact from "./components/Contact";
import "./index.css";

export default function App() {
  return (
    <div className="app-layout">
      <Navbar />
      <main className="main-content">
        <Home />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Publications />
        <Education />
        <Certificates />
        <Contact />
      </main>
    </div>
  );
}
