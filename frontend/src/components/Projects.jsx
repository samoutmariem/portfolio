import React from "react";
import "./Projects.css";

export default function Projects() {
  return (
    <section className="projects" id="projects">

      <div className="section-header">
        <h2>Projects</h2>
        <p>Some of my recent work</p>
      </div>

      <div className="projects-grid">

        <div className="project-card">
          <h3>Odoo 3D Warehouse System</h3>
          <p>
            Real-time 3D warehouse visualization integrated into Odoo Inventory
            using Three.js and Blender GLTF models.
          </p>
          <span>Odoo · Python · Three.js · PostgreSQL</span>
        </div>

        <div className="project-card">
          <h3>ERP Migration Framework</h3>
          <p>
            Automated migration system for Odoo versions 13–17 with rollback
            strategy and data validation pipeline.
          </p>
          <span>Python · Odoo · PostgreSQL</span>
        </div>

        <div className="project-card">
          <h3>High Performance Reporting Engine</h3>
          <p>
            Optimized reporting system reducing query execution time by 90%
            using raw SQL and indexing strategy.
          </p>
          <span>Python · PostgreSQL · Performance Tuning</span>
        </div>

      </div>

    </section>
  );
}