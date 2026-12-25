import React from 'react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="section about-section">
      <div className="container">
        <h2 className="section-title animate-fade-in">About Me</h2>

        <div className="about-grid">
          {/* Left Column: Summary and Objectives */}
          <div className="about-card glass-card">
            <h3 className="about-card-title">Who I Am</h3>
            <p className="about-text">
              I am a Full-Stack Web Developer with a strong focus on building responsive, robust, and user-centric web applications. With expertise spanning frontend interfaces and complex backend architectures, I turn code into dynamic digital experiences.
            </p>
            <p className="about-text">
              I love finding elegant solutions to complex coding problems and writing scalable, clean code that follows industry best practices.
            </p>

            <h3 className="about-card-title margin-top">Career Objective</h3>
            <p className="about-text objective">
              "To secure a challenging position in a growth-oriented organization where I can utilize my technical skills in Full-Stack Development (React.js, Node.js, Express, MongoDB) to design, develop, and maintain high-quality applications while continuously learning and contributing to team success."
            </p>
          </div>

          {/* Right Column: Education details */}
          <div className="about-card glass-card">
            <h3 className="about-card-title">Education</h3>

            <div className="timeline">
              <div className="timeline-item">
                <div className="timeline-dot"></div>
                <span className="timeline-date">2024 - 2028</span>
                <h4 className="timeline-title">Bachelor of Technology (B.Tech)</h4>
                <h5 className="timeline-subtitle">Computer Science & Engineering</h5>
                <p className="timeline-desc">
                  Focused on software engineering principles, web development, data structures, algorithms, and database management systems.
                </p>
              </div>

              <div className="timeline-item">
                <div className="timeline-dot"></div>
                <span className="timeline-date">2022 - 2024</span>
                <h4 className="timeline-title">Intermediate Education</h4>
                <h5 className="timeline-subtitle">MPC Stream</h5>
                <p className="timeline-desc">
                  Completed senior secondary school with a major in Mathematics, Physics, and Chemistry.
                </p>
              </div>

              <div className="timeline-item">
                <div className="timeline-dot"></div>
                <span className="timeline-date">Completed 2022</span>
                <h4 className="timeline-title">Secondary School Certificate (SSC)</h4>
                <h5 className="timeline-subtitle">State Board</h5>
                <p className="timeline-desc">
                  Acquired 98% in school credentials with academic honors.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
