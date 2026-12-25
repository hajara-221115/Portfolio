import React from 'react';
import './Skills.css';

const Skills = () => {
  const skillsData = [
    {
      name: 'HTML',
      level: 95,
      color: '#e34f26',
      icon: (
        <svg viewBox="0 0 24 24" width="30" height="30" fill="currentColor">
          <path d="M1.5 0h21l-1.9 21.2L12 24 3.4 21.2zM19.1 4H4.9l1.2 13.5 5.9 1.9 5.9-1.9zm-3.2 7H9.2l-.2-1.9h6.7l.2-2.1H6.7l.6 6.1h7.8l-.3 3.1-2.8.9-2.8-.9-.2-2.1H7l.3 4.2 4.7 1.5 4.7-1.5z"/>
        </svg>
      )
    },
    {
      name: 'CSS',
      level: 90,
      color: '#1572b6',
      icon: (
        <svg viewBox="0 0 24 24" width="30" height="30" fill="currentColor">
          <path d="M1.5 0h21l-1.9 21.2L12 24 3.4 21.2zM19.1 4H4.9l1.2 13.5 5.9 1.9 5.9-1.9zm-3.1 4H6.8l.2 2.1h8.8l-.4 4.1-3.4 1.1-3.4-1.1-.2-2.1H6.2l.4 4.2 5.4 1.8 5.4-1.8z"/>
        </svg>
      )
    },
    {
      name: 'JavaScript',
      level: 90,
      color: '#f7df1e',
      icon: (
        <svg viewBox="0 0 24 24" width="30" height="30" fill="currentColor">
          <path d="M0 0h24v24H0zM21.9 18.2c0-1.8-1.1-2.8-3.3-2.8-1.2 0-2 .4-2.5 1l1.3 1.2c.4-.4.8-.6 1.2-.6.7 0 1.1.4 1.1.9v.1c-.6-.4-1.4-.6-2.2-.6-2 0-3.3 1-3.3 2.7 0 1.6 1.2 2.6 3 2.6 1.5 0 2.4-.6 2.8-1.3h.1v1.1h2.2v-4.3zm-2.2 2.3c-.3.4-.8.6-1.3.6-.7 0-1.1-.4-1.1-.9 0-.6.5-.9 1.2-.9.5 0 1 .1 1.2.3v.9zM12 18.2c0-1.8-1.1-2.8-3.3-2.8-1.2 0-2 .4-2.5 1l1.3 1.2c.4-.4.8-.6 1.2-.6.7 0 1.1.4 1.1.9v.1c-.6-.4-1.4-.6-2.2-.6-2 0-3.3 1-3.3 2.7 0 1.6 1.2 2.6 3 2.6 1.5 0 2.4-.6 2.8-1.3h.1v1.1H12v-4.3zm-2.2 2.3c-.3.4-.8.6-1.3.6-.7 0-1.1-.4-1.1-.9 0-.6.5-.9 1.2-.9.5 0 1 .1 1.2.3v.9z"/>
        </svg>
      )
    },
    {
      name: 'React.js',
      level: 88,
      color: '#61dafb',
      icon: (
        <svg className="react-spin-icon" viewBox="0 0 24 24" width="30" height="30" fill="currentColor">
          <path d="M24 12c0-1.8-1.4-3.5-3.8-5-3.6-2.2-8.5-3.1-12.7-2.3C6.3 5 5 5.6 4.3 6.4c-1.3 1.5-.7 3.5 1.5 5 2.2 1.4 5 2.5 7.9 3 4.2.7 8.5-.1 10.3-2 .5-.5 1-1.2 1-1.8zm-12.6 2.3c-2.9-.5-5.7-1.6-7.9-3-2.2-1.5-2.8-3.5-1.5-5 .7-.8 2-1.4 3.2-1.7 4.2-.8 9.1.1 12.7 2.3 2.4 1.5 3.8 3.2 3.8 5 0 .6-.5 1.3-1 1.8-1.8 1.9-6.1 2.7-10.3 2zM0 12c0 1.8 1.4 3.5 3.8 5 3.6 2.2 8.5 3.1 12.7 2.3 1.2-.3 2.5-.9 3.2-1.7 1.3-1.5.7-3.5-1.5-5-2.2-1.4-5-2.5-7.9-3-4.2-.7-8.5.1-10.3 2-.5.5-1 1.2-1 1.8z"/>
        </svg>
      )
    },
    {
      name: 'Node.js',
      level: 85,
      color: '#339933',
      icon: (
        <svg viewBox="0 0 24 24" width="30" height="30" fill="currentColor">
          <path d="M12 2L2 7.7v11.4L12 25l10-5.7V7.7L12 2zm8.4 6.3V18l-8.4 4.8-8.4-4.8V8.3l8.4-4.8 8.4 4.8zM12 5.5c-3.6 0-6.5 2.9-6.5 6.5s2.9 6.5 6.5 6.5 6.5-2.9 6.5-6.5-2.9-6.5-6.5-6.5zm0 10.8c-2.4 0-4.3-1.9-4.3-4.3S9.6 7.7 12 7.7s4.3 1.9 4.3 4.3-1.9 4.3-4.3 4.3z"/>
        </svg>
      )
    },
    {
      name: 'Express.js',
      level: 85,
      color: '#ffffff',
      icon: (
        <svg viewBox="0 0 24 24" width="30" height="30" fill="currentColor">
          <path d="M24 12c0-6.6-5.4-12-12-12S0 5.4 0 12s5.4 12 12 12 12-5.4 12-12zm-12.9 5h-2.2V7.1h2.2V17zm4.5-4.4h-2.1V17h-2.2V7.1h2.2V11h2.1V7.1h2.2V17H15.6v-4.4z"/>
        </svg>
      )
    },
    {
      name: 'MongoDB',
      level: 80,
      color: '#47a248',
      icon: (
        <svg viewBox="0 0 24 24" width="30" height="30" fill="currentColor">
          <path d="M12 0c-.3 0-.6.1-.8.3L7 5.5C5.8 7.3 5 9.5 5 12c0 4.1 3.1 7.5 7 7.9v3.6c0 .3.2.5.5.5s.5-.2.5-.5v-3.6c3.9-.4 7-3.8 7-7.9 0-2.5-.8-4.7-2-6.5l-4.2-5.2c-.2-.2-.5-.3-.8-.3zm0 2.2l3.4 4.3C16.3 7.8 17 9.8 17 12c0 3.3-2.2 6.1-5 6.8V2.2z"/>
        </svg>
      )
    },
    {
      name: 'Git & GitHub',
      level: 85,
      color: '#f05032',
      icon: (
        <svg viewBox="0 0 24 24" width="30" height="30" fill="currentColor">
          <path d="M23.3 10.9L13.1.7C12.7.3 12 .3 11.6.7L8.9 3.4l2.8 2.8c.8-.3 1.8-.1 2.5.6.7.7.9 1.7.6 2.5l2.8 2.8c.8-.3 1.8-.1 2.5.6.9.9.9 2.4 0 3.3-.9.9-2.4.9-3.3 0-.7-.7-.9-1.7-.6-2.5L13.4 11c-.3.8-.1 1.8.6 2.5.7.7 1.7.9 2.5.6l2.8 2.8c-.3.8-.1 1.8.6 2.5.9.9.9 2.4 0 3.3-.9.9-2.4.9-3.3 0-.7-.7-.9-1.7-.6-2.5l-2.8-2.8c-.8.3-1.8.1-2.5-.6-.7-.7-.9-1.7-.6-2.5L7.2 11c-.3.8-.1 1.8.6 2.5.7.7 1.7.9 2.5.6l2.8 2.8c-.3.8-.1 1.8.6 2.5.9.9.9 2.4 0 3.3-.9.9-2.4.9-3.3 0-.7-.7-.9-1.7-.6-2.5L.7 13.1c-.4-.4-.4-1.1 0-1.5L10.9.7c.4-.4 1.1-.4 1.5 0l10.9 10.2c.4.4.4 1.1 0 1.5l-10.9 10.2c-.4.4-1.1.4-1.5 0"/>
        </svg>
      )
    }
  ];

  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        <h2 className="section-title">My Skills</h2>
        
        <div className="skills-grid">
          {skillsData.map((skill, index) => (
            <div key={index} className="skill-card glass-card">
              <div className="skill-header">
                <div 
                  className="skill-icon-wrapper"
                  style={{ color: skill.color }}
                >
                  {skill.icon}
                </div>
                <div className="skill-info">
                  <h3 className="skill-name">{skill.name}</h3>
                  <span className="skill-percentage">{skill.level}%</span>
                </div>
              </div>
              
              <div className="skill-progress-container">
                <div 
                  className="skill-progress-bar"
                  style={{ 
                    '--target-width': `${skill.level}%`,
                    backgroundColor: skill.color 
                  }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
