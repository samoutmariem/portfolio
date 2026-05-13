import React from "react";
import "./Contact.css";

export default function Contact() {
  return (
    <section className="contact" id="contact">

      <div className="section-header">
        <h2>Contact</h2>
        <p>Get in touch with me</p>
      </div>

      <div className="contact-container">

        {/* LEFT INFO */}
        <div className="contact-info">
          <p><strong>Email:</strong> samout.maryem97@gmail.com</p>
          <p><strong>Phone:</strong> +216 98 100 490</p>
          <p><strong>Location:</strong> Tunisia</p>
          <p><strong>Availability:</strong> Remote / Relocation</p>
        </div>

        {/* RIGHT FORM */}
        <form className="contact-form">
          <input type="text" placeholder="Your Name" />
          <input type="email" placeholder="Your Email" />
          <textarea placeholder="Message"></textarea>
          <button type="submit">Send Message</button>
        </form>

      </div>

    </section>
  );
}