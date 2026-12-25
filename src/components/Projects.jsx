import React, { useState } from 'react';
import './Projects.css';

const staticProjects = [
  {
    _id: '1',
    title: 'Birthday Wishes Website',
    description:
      'A heartfelt, interactive birthday wishes website featuring animated gift wrappers, surprise reveal effects, confetti celebrations, and personalized messages. Built with pure HTML, CSS, and JavaScript to deliver a delightful and memorable experience for loved ones.',
    image: '/images/birthdaycard.png',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    githubLink: '',
    liveLink: '',
  },
  {
    _id: '2',
    title: 'BusinessCard',
    description:
      'A sleek digital business card application that presents professional contact information in a modern, card-style layout. Features smooth flip animations, QR code integration, and a clean design that makes a lasting first impression in the digital world.',
    image: '/images/business_card.png',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    githubLink: '',
    liveLink: '',
  },
  {
    _id: '3',
    title: 'Blackjack Game',
    description:
      'A fully functional browser-based Blackjack card game with real game logic including hit, stand, and bust mechanics. Features an intuitive UI with card animations, score tracking, and a chip-based betting system for an authentic casino experience.',
    image: '/images/blackjack.png',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    githubLink: '',
    liveLink: '',
  },
  {
    _id: '4',
    title: 'Favourite Town',
    description:
      'An engaging web page dedicated to showcasing a favourite hometown, complete with local highlights, cultural attractions, photo galleries, and interesting facts. Designed with vibrant visuals and smooth navigation to bring the town\'s charm to life online.',
    image: '/images/Hometown.png',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    githubLink: '',
    liveLink: '',
  },
  {
    _id: '5',
    title: 'Basketball Scoreboard',
    description:
      'A dynamic basketball scoreboard application that tracks live scores, fouls, and game time for two competing teams. Features real-time score updates, an intuitive control panel, and a bold stadium-style display to replicate the excitement of a real game.',
    image: '/images/basketball_scoreboard.png',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    githubLink: '',
    liveLink: '',
  },
  {
    _id: '6',
    title: 'Counter App',
    description:
      'A clean and minimalist counter application that allows users to increment, decrement, and reset a count with satisfying click interactions. Built as a practical exercise in DOM manipulation and state management, with smooth animations and a polished UI.',
    image: '/images/counter_app.png',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    githubLink: '',
    liveLink: '',
  },
];

const allFilters = ['All', 'HTML', 'CSS', 'JavaScript'];

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects =
    activeFilter === 'All'
      ? staticProjects
      : staticProjects.filter((p) =>
          p.technologies.some(
            (tech) => tech.toLowerCase() === activeFilter.toLowerCase()
          )
        );

  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <h2 className="section-title">My Projects</h2>

        {/* Filter Pills */}
        <div className="filter-container">
          {allFilters.map((filter) => (
            <button
              key={filter}
              className={`filter-btn ${activeFilter === filter ? 'active' : ''}`}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="projects-grid">
          {filteredProjects.length > 0 ? (
            filteredProjects.map((project) => (
              <article key={project._id} className="project-card glass-card">
                <div className="project-img-wrapper">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="project-image"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src =
                        'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=600';
                    }}
                  />
                </div>

                <div className="project-content">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-description">{project.description}</p>

                  <div className="project-tech-tags">
                    {project.technologies.map((tech, i) => (
                      <span key={i} className="tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="project-links">
                    {project.githubLink && (
                      <a
                        href={project.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-link-btn"
                        aria-label="GitHub Repository"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
                        Code
                      </a>
                    )}
                    {project.liveLink && (
                      <a
                        href={project.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-link-btn"
                        aria-label="Live Project Demo"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                        Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))
          ) : (
            <div className="no-projects">
              <p>No projects found matching tech: "{activeFilter}".</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Projects;
