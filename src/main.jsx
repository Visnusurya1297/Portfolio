import React from 'react';
import { createRoot } from 'react-dom/client';

console.log("React:", React);
console.log("createRoot:", createRoot);

const rootElement = document.getElementById('root');

console.log("Root element:", rootElement);

const root = createRoot(rootElement);

root.render(
  React.createElement(
    'h1',
    {
      style: {
        color: 'black',
        backgroundColor: 'white',
        padding: '50px',
        minHeight: '100vh'
      }
    },
    'REACT IS WORKING!'
  )
);