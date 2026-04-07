import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

// Load ml5.js from CDN (only library not available in npm)
const loadML5 = () => {
  return new Promise((resolve) => {
    if (window.ml5) {
      resolve();
    } else {
      const script = document.createElement('script');
      script.src = 'https://unpkg.com/ml5@0.12.0/dist/ml5.min.js';
      script.onload = resolve;
      script.onerror = resolve; // Still render even if ml5 fails
      document.head.appendChild(script);
    }
  });
};

// Initialize app
loadML5().then(() => {
  ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
});
