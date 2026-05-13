import React from "react";
import "./About.css";
import profile from "../assets/profile.jpg";

export default function About() {
  return (
    <section className="about" id="about">

      <div className="about-header">
        <h2>About</h2>
       <p className="role">
            Full-Stack Odoo Developer | Python · ERP · API Integration
          </p>
      </div>

     <div className="about-main">

  {/* LEFT IMAGE */}
  <div className="about-img">
    <img src={profile} alt="Mariem Samout" />
  </div>

  {/* RIGHT DETAILS */}
  <div className="about-details">

    {/* INFO GRID (SIMPLE 2 COLUMNS TEXT) */}
    <div className="info-grid">

      <div className="info-box">
        <p><strong>Email:</strong> samout.maryem97@gmail.com</p>
        <p><strong>Phone:</strong> +216 98 100 490</p>
        <p><strong>Location:</strong> Tunisia</p>
        <p><strong>Degree:</strong> Computer Engineering</p>
      </div>

      <div className="info-box">
        <p><strong>Availability:</strong> Remote / Relocation</p>
        <p><strong>Freelance:</strong> Available</p>
        <p><strong>Contract:</strong> CDI / CDD / Freelance</p>
      </div>

    </div>

  </div>

</div>

      <div className="skills-section">

        <h3>Skills</h3>

        <div className="skills-grid">

          <div className="skill-box">
            <h4>Odoo / ERP</h4>

            <div className="skill">
              <span>Odoo 13–18</span>
              <div className="bar"><div style={{ width: "95%" }}></div></div>
            </div>

            <div className="skill">
              <span>ORM / QWeb</span>
              <div className="bar"><div style={{ width: "90%" }}></div></div>
            </div>

            <div className="skill">
              <span>OWL Framework</span>
              <div className="bar"><div style={{ width: "85%" }}></div></div>
            </div>
          </div>

          <div className="skill-box">
            <h4>Backend</h4>

            <div className="skill">
              <span>Python</span>
              <div className="bar"><div style={{ width: "95%" }}></div></div>
            </div>

            <div className="skill">
              <span>Django</span>
              <div className="bar"><div style={{ width: "85%" }}></div></div>
            </div>

            <div className="skill">
              <span>PostgreSQL</span>
              <div className="bar"><div style={{ width: "90%" }}></div></div>
            </div>
          </div>

          <div className="skill-box">
            <h4>Frontend</h4>

            <div className="skill">
              <span>JavaScript</span>
              <div className="bar"><div style={{ width: "80%" }}></div></div>
            </div>

            <div className="skill">
              <span>HTML / CSS</span>
              <div className="bar"><div style={{ width: "90%" }}></div></div>
            </div>

            <div className="skill">
              <span>jQuery</span>
              <div className="bar"><div style={{ width: "75%" }}></div></div>
            </div>
          </div>

          <div className="skill-box">
            <h4>DevOps</h4>

            <div className="skill">
              <span>Docker</span>
              <div className="bar"><div style={{ width: "80%" }}></div></div>
            </div>

            <div className="skill">
              <span>Linux</span>
              <div className="bar"><div style={{ width: "85%" }}></div></div>
            </div>

            <div className="skill">
              <span>Git</span>
              <div className="bar"><div style={{ width: "90%" }}></div></div>
            </div>
          </div>

          <div className="skill-box">
            <h4>Data & AI</h4>

            <div className="skill">
              <span>Machine Learning</span>
              <div className="bar"><div style={{ width: "70%" }}></div></div>
            </div>

            <div className="skill">
              <span>Pandas / NumPy</span>
              <div className="bar"><div style={{ width: "80%" }}></div></div>
            </div>

            <div className="skill">
              <span>OpenCV</span>
              <div className="bar"><div style={{ width: "75%" }}></div></div>
            </div>
          </div>

          <div className="skill-box">
            <h4>Languages</h4>

            <div className="skill">
              <span>Arabic</span>
              <div className="bar"><div style={{ width: "100%" }}></div></div>
            </div>

            <div className="skill">
              <span>French</span>
              <div className="bar"><div style={{ width: "90%" }}></div></div>
            </div>

            <div className="skill">
              <span>English</span>
              <div className="bar"><div style={{ width: "85%" }}></div></div>
            </div>

            <div className="skill">
              <span>German</span>
              <div className="bar"><div style={{ width: "40%" }}></div></div>
            </div>
          </div>

        </div>
      </div>

    </section>
  );
}