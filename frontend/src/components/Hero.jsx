import React from "react";
import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero" id="home">
      
      <div className="overlay">
        <div className="hero-content">
          
          <h1>
            Mariem Samout
          </h1>

          <h2>
            Odoo Python Developer
          </h2>

          <a href="#about" className="btn">
            About Me
          </a>

        </div>
      </div>

    </section>
  );
}