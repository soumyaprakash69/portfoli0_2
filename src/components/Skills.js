import React from 'react';

const Skills = ({ data }) => {
  return (
    <div className="skills-section terminal-window">
      <div className="terminal-header">Skills</div>
      <div className="terminal-content">
        <p>&gt; SCANNING_SKILLSET_DATABASE...</p>
        {Object.entries(data).map(([category, skills]) => (
          <div key={category} className="skill-category">
            <p className="category-title">[{category.toUpperCase()}]</p>
            <ul>
              {skills.map((skill, index) => (
                <li key={index}>- {skill.name} {skill.version && `[${skill.version}]`}</li>
              ))}
            </ul>
          </div>
        ))}
        <p>&gt; SKILLSET_DATABASE_RETRIEVED_SUCCESSFULLY.</p>
      </div>
    </div>
  );
};

export default Skills;