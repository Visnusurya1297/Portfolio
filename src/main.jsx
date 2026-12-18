import React from 'react';
import { createRoot } from 'react-dom/client';

const rootElement = document.getElementById('root');

console.log('1. Root element:', rootElement);

try {
  const root = createRoot(rootElement);
  console.log('2. React root created');

  root.render(
    React.createElement(
      'h1',
      {
        style: {
          color: 'red',
          background: 'white',
          padding: '50px',
          fontSize: '40px'
        }
      },
      'REACT RENDER TEST'
    )
  );

  console.log('3. Render called');

  setTimeout(() => {
    console.log('4. Rendered HTML:', rootElement.innerHTML);
  }, 1000);

} catch (error) {
  console.error('REACT ERROR:', error);
}