import React from 'react';
import { createRoot } from 'react-dom/client';

const root = createRoot(document.getElementById('root'));

root.render(
  <div style={{
    background: 'white',
    color: 'black',
    minHeight: '100vh',
    padding: '50px'
  }}>
    <h1>React is Working!</h1>
    <p>Vercel deployment test successful.</p>
  </div>
);