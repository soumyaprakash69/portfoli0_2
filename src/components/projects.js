import React from 'react';

const Projects = ({ data }) => {
  return (
    <div className="projects-section terminal-window">
      <div className="terminal-header">Projects</div>
      <div className="terminal-content">
        <p>&gt; ACCESSING_PROJECT_DATABASE...</p>
        {data.map(project => (
          <div key={project.id} className="project-item">
            <p className="project-title">[{project.id}: {project.name.toUpperCase()}]</p>
            <p>&gt; STATUS: {project.status}</p>
            <p>&gt; DESCRIPTION: {project.description}</p>
            <p>&gt; LINK:
              <a href={project.github} target="_blank" rel="noopener noreferrer"> [GITHUB_REPO]</a>
              {project.live && <a href={project.live} target="_blank" rel="noopener noreferrer"> [LIVE_DEMO]</a>}
            </p>
          </div>
        ))}
        <p>&gt; PROJECT_DATABASE_SYNCED.</p>
      </div>
    </div>
  );
};

export default Projects;