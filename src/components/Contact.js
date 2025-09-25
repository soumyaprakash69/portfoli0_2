import React from 'react';

const Contact = ({ data }) => {
  return (
    <div className="contact-section terminal-window">
      <div className="terminal-header">Contact</div>
      <div className="terminal-content">
        <p>> ESTABLISHING_SECURE_CONNECTION...</p>
        <p>> CONTACT_CHANNELS_OPEN:</p>
        <p>[EMAIL]: <a href={`mailto:${data.email}`}>{data.email}</a></p>
        <p>[LINKEDIN]: <a href={data.linkedin} target="_blank" rel="noopener noreferrer">LINKEDIN_PROFILE</a></p>
        <p>[GITHUB]: <a href={data.github} target="_blank" rel="noopener noreferrer">GITHUB_PROFILE</a></p>
        <p>> CONNECTION_STATUS: SECURE_COMMUNICATION_ENABLED.</p>
      </div>
    </div>
  );
};

export default Contact;