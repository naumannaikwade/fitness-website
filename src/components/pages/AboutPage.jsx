import React from "react";
import "./AboutPage.css";

function AboutPage() {
  return (
    <section className="about-page">
      <div className="about-container">
        <div className="about-header">
          <h2>About Me</h2>
          <p>My Journey to Fitness</p>
        </div>
        <div className="about-content">
          <div className="about-image">
            <img
              src="https://images.pexels.com/photos/3912944/pexels-photo-3912944.jpeg"
              alt="Fitness Trainer Alex Ray"
            />
          </div>
          <div className="about-text">
            <h3>NAUMAN NAIKWADE, Certified Personal Trainer</h3>
            <p>
              My passion for fitness isn't just a career; it's a lifestyle. After
              transforming my own health and discovering the incredible mental
              and physical benefits of strength training, I knew I had to share
              that power with others. I became a certified personal trainer
              through the National Academy of Sports Medicine (NASM) and have
              since dedicated myself to helping clients break through their
              plateaus and achieve goals they never thought possible.
            </p>
            <p>
              My philosophy is built on sustainability and empowerment. I don't
              believe in quick fixes or extreme diets. I believe in building
              strong foundations, mastering fundamental movements, and creating
              healthy habits that last a lifetime. Together, we'll build a
              program that fits your life, pushes your limits, and makes you
              fall in love with the process.
            </p>

            <div className="about-stats">
              <div className="stat">
                <p>5+</p>
                <p>Years Experience</p>
              </div>
              <div className="stat">
                <p>NASM</p>
                <p>Certified</p>
              </div>
              <div className="stat">
                <p>200+</p>
                <p>Clients Transformed</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutPage;
