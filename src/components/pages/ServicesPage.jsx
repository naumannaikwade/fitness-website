import React from "react";
import "./ServicesPage.css";
import { Link } from "react-router-dom";

function ServicesPage() {
  return (
    <section className="services-page">
      <div className="services-container">
        <div className="services-header">
          <h2>Training Programs</h2>
          <p>
            Choose the path that's right for you. All programs are tailored to
            your unique goals and fitness level.
          </p>
        </div>

        <div className="services-grid">
          {/* Card 1 */}
          <div className="service-card">
            <h3>One-on-One Training</h3>
            <p className="card-desc">The ultimate personalized experience.</p>
            <p className="card-price">
              $75<span>/session</span>
            </p>
            <ul>
              <li>Fully Customized Workouts</li>
              <li>Nutritional Guidance</li>
              <li>Weekly Check-ins & Adjustments</li>
              <li>Direct Support & Accountability</li>
            </ul>
            <Link
              to="/contact"
              className="btn"
            >
              Book Now
            </Link>
          </div>

          {/* Card 2 */}
          <div className="service-card popular">
            <span className="badge">MOST POPULAR</span>
            <h3>Online Coaching</h3>
            <p className="card-desc">Expert guidance, anywhere you are.</p>
            <p className="card-price">
              $199<span>/month</span>
            </p>
            <ul>
              <li>Personalized Monthly Program</li>
              <li>Video Form Reviews</li>
              <li>Bi-Weekly Video Calls</li>
              <li>24/7 App-Based Support</li>
            </ul>
            <Link
              to="/contact"
              className="btn"
            >
              Get Started
            </Link>
          </div>

          {/* Card 3 */}
          <div className="service-card">
            <h3>Group Classes</h3>
            <p className="card-desc">Motivation in a community setting.</p>
            <p className="card-price">
              $25<span>/class</span>
            </p>
            <ul>
              <li>High-Intensity Interval Training</li>
              <li>Strength & Conditioning Focus</li>
              <li>Energetic and Supportive Atmosphere</li>
              <li>All Fitness Levels Welcome</li>
            </ul>
            <Link
              to="/contact"
              className="btn"
            >
              Join a Class
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ServicesPage;
