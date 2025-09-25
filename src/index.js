import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css'; // You can use App.css or index.css, just ensure consistency
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);