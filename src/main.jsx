import React from 'react';
import { createRoot } from 'react-dom/client';

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Root element not found in index.html');
}

const root = createRoot(rootElement);

root.render(
  <h1 style={{ color: 'red', padding: '50px' }}>
    REACT IS WORKING!
  </h1>
);