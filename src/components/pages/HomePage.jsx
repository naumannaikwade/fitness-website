import React from "react";
import { NavLink } from "react-router-dom";
import "./HomePage.css";

const features = [
  { title: "Personalized Plans", description: "Tailored workouts to smash your fitness goals." },
  { title: "Nutrition Guidance", description: "Custom meal plans that fuel your transformation." },
  { title: "Progress Tracking", description: "Track results, set goals, and celebrate milestones." },
];

const stats = [
  { number: "5+", label: "Years Experience" },
  { number: "200+", label: "Clients Transformed" },
  { number: "NASM", label: "Certified Trainer" },
];

const HomePage = () => {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="home-hero">
        <div className="home-overlay">
          <div className="home-content">
            <h1 className="home-title">
              Forge Your Strongest, Healthiest Self
            </h1>
            <p className="home-subtitle">
              Transform your body and mind with personalized programs crafted for real, lasting results. Join a community that thrives on health, strength, and confidence.
            </p>
            <NavLink to="/services" className="home-cta">
              Explore Programs
            </NavLink>
          </div>
        </div>
        <div className="scroll-down-indicator">
          <span></span>
        </div>
      </section>

      {/* Stats Section */}
      <section className="home-stats">
        <div className="stats-container">
          {stats.map((stat, index) => (
            <div className="stat-card" key={index}>
              <h3>{stat.number}</h3>
              <p>{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="home-features">
        <div className="features-container">
          {features.map((f, index) => (
            <div className="feature-card" key={index}>
              <h3>{f.title}</h3>
              <p>{f.description}</p>
            </div>
          ))}
        </div>
      </section>

      
    </div>
  );
};

export default HomePage;
