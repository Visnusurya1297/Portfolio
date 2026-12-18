import React from 'react';
import { createRoot } from 'react-dom/client';

function renderApp() {
  const rootElement = document.getElementById('root');

  console.log('DOM ready:', document.readyState);
  console.log('Root element:', rootElement);
  console.log('Is HTML element:', rootElement instanceof HTMLElement);

  if (!rootElement) {
    console.error('Root element is missing!');
    return;
  }

  try {
    const root = createRoot(rootElement);

    root.render(
      <h1 style={{ color: 'red', padding: '50px' }}>
        REACT IS WORKING!
      </h1>
    );

    console.log('React render called successfully');
  } catch (error) {
    console.error('React initialization failed:', error);
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', renderApp, { once: true });
} else {
  renderApp();
}