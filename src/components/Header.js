import React from 'react';
import TerminalText from './TerminalText';

const Header = ({ data }) => {
  return (
    <div className="header-section">
      <h1 className="name">{data.name}</h1>
      <p className="tagline">
        [SYSTEM_INITIATED] // {data.year} @ {data.college}
      </p>
      <div className="roles">
        <TerminalText texts={data.roles} />
      </div>
    </div>
  );
};

export default Header;