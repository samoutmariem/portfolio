import React from "react";
import "./Navbar.css";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Navbar() {
  return (
    <nav className="navbar">
      
      <div className="logo">
        Mariem
      </div>

      <ul className="nav-links">
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#contact">Contact</a></li>
        <li><a href="#resume">Resume</a></li>
      </ul>

      <div className="social">
  <a href="https://github.com" target="_blank" rel="noreferrer">
    <FaGithub size={22} />
  </a>

  <a href="https://linkedin.com" target="_blank" rel="noreferrer">
    <FaLinkedin size={22} />
  </a>
</div>

    </nav>
  );
}