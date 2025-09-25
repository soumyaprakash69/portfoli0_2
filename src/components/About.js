import React from 'react';

const About = ({ data }) => {
  return (
    <div className="about-section terminal-window">
      <div className="terminal-header">About Me</div>
      <div className="terminal-content">
        <p>&gt; USER_PROFILE_ACCESS_GRANTED: {data.name}</p>
        <p>&gt; AGE: {data.age}_YEARS_OLD</p>
        <p>&gt; INSTITUTION: {data.college.toUpperCase()}</p>
        <br />
        <p>[LOADING_BIO_DATA...]</p>
        <p className="bio-text">{data.bio}</p>
        <p>[BIO_DATA_LOAD_COMPLETE]</p>
      </div>
    </div>
  );
};

export default About;