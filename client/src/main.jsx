import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';

/**
 * main.jsx — Application entry point.
 *
 * StrictMode is kept in development to surface side-effects and
 * deprecated API usage early. It has zero impact on production.
 */
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
