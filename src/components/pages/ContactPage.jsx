import React, { useState } from "react";
import "./ContactPage.css";
import { FaInstagram, FaFacebookF, FaYoutube } from "react-icons/fa";

const apiKey = process.env.REACT_APP_WEB3FORM_API_KEY;

function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Sending...");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: process.env.REACT_APP_WEB3FORMS_KEY,
          ...formData
        })
      });

      const result = await response.json();
      if (result.success) {
        setStatus("Message sent successfully!");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus("Failed to send message. Try again.");
      }
    } catch (error) {
      console.error(error);
      setStatus("An error occurred. Please try again.");
    }
  };

  return (
    <section className="contact-page">
      <div className="contact-container">
        <div className="contact-header">
          <h2>Get In Touch</h2>
          <p>Ready to start your transformation? Let's talk.</p>
        </div>

        <div className="contact-grid">
          {/* Form */}
          <div className="contact-form">
            <h3>Send a Message</h3>
            <form onSubmit={handleSubmit}>
              <label>Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
              <label>Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
              <label>Message</label>
              <textarea
                name="message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
              <button type="submit">Submit</button>
            </form>
            {status && <p className="status-message">{status}</p>}
          </div>

          {/* Contact Info */}
          <div className="contact-info">
            <h3>Contact Information</h3>
            <p>Email: nauman@fitness.com</p>
            <p>Phone: (555) 123-4567</p>
            <p>
              Address: 123 Fitness Ave,<br />
              Wellness City, ST 90210
            </p>

            <h3>Follow Me</h3>
            <div className="social-links">
              <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer">
                <FaInstagram size={30} />
              </a>
              <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer">
                <FaFacebookF size={30} />
              </a>
              <a href="https://www.youtube.com" target="_blank" rel="noopener noreferrer">
                <FaYoutube size={30} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactPage;
