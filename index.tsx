
import React from 'react';
import ReactDOMClient from 'react-dom/client';
import App from './App.tsx';

const rootElement = document.getElementById('root');

if (!rootElement) {
  console.error("Critical: Could not find root element with id 'root'. Check index.html.");
} else {
  try {
    const root = ReactDOMClient.createRoot(rootElement);
    root.render(
      <React.StrictMode>
        <App />
      </React.StrictMode>
    );
  } catch (err) {
    console.error("Critical: React failed to mount.", err);
    rootElement.innerHTML = `<div style="color: red; padding: 20px; font-family: sans-serif;">
      <h2>Application Failed to Load</h2>
      <p>${err.message}</p>
      <p>Check the browser console for details.</p>
    </div>`;
  }
}
