import React from 'react';
import './index.css';
import Header from './components/Header';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/projects';
import Contact from './components/Contact';
import portfolioData from './data/portfolioData';

function App() {
    return (
        <div className="hacker-portfolio">
            <div className="terminal-container">
                <Header data={portfolioData} />
                <About data={portfolioData} />
                <Skills data={portfolioData.skills} />
                <Projects data={portfolioData.projects} />
                <Contact data={portfolioData.contact} />
            </div>
        </div>
    );
}

export default App;