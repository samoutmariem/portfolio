import React from "react";
import "./Resume.css";

export default function Resume() {
  return (
    <section className="resume" id="resume">

      <div className="resume-header">
        <h2>Resume</h2>
        <p>Education & Professional Experience</p>
      </div>

      <div className="resume-container">

        {/* 🔥 ONE TIMELINE LINE FOR EVERYTHING */}
        <div className="timeline-line"></div>

        {/* ================= EDUCATION FIRST ================= */}

        <div className="resume-item">

          <div className="resume-left">
            <h3>Education</h3>
          </div>

          <div className="resume-right">
            <ul>
              <li>
                <strong>National Diploma in Computer Engineering</strong><br />
                2019 – 2022<br />
                National School of Computer Science (ENSI), Tunisia<br />
                Specialisation: Data Science & Computer Vision
              </li>

              <li>
                <strong>Physics-Chemistry Preparatory Cycle</strong><br />
                2017 – 2019<br />
                Higher School of Sciences and Technologies of Hammam Sousse, Tunisia
              </li>
            </ul>
          </div>

        </div>

        {/* ================= EXPERIENCE ================= */}

        <div className="resume-item">

          <div className="resume-left">
            <h3>Full-Stack Odoo Developer</h3>
            <span>GreenSoft IT</span>
            <p>Sep 2022 – Present | Tunisia</p>
          </div>

          <div className="resume-right">
            <ul>
              <li>Performance Engineering: Optimized Odoo ORM queries using PostgreSQL indexing — reduced reports by 90%.</li>
              <li>ERP Migration Lead: Delivered 5+ migrations (v13–v17) with zero data loss.</li>
              <li>Custom Modules: Built 10+ Odoo modules for automation and invoicing.</li>
              <li>API Integration: Developed REST APIs for external systems integration.</li>
              <li>Frontend: Built OWL-based UI and e-commerce features.</li>
              <li>Leadership: Mentored junior developers and improved code quality process.</li>
            </ul>
          </div>

        </div>

        <div className="resume-item">

          <div className="resume-left">
            <h3>Odoo Developer Intern</h3>
            <span>Continuous Net</span>
            <p>Feb 2022 – Aug 2022 | Tunisia</p>
          </div>

          <div className="resume-right">
            <ul>
              <li>Built real-time 3D warehouse visualization using Three.js and Blender GLTF.</li>
              <li>Extended Odoo backend with Python & PostgreSQL for live stock data.</li>
              <li>Created custom controllers for interactive warehouse monitoring.</li>
            </ul>
          </div>

        </div>

      </div>
    </section>
  );
}