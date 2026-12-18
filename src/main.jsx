import React from 'react';
import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';

const rootElement = document.getElementById('root');

try {
  const root = createRoot(rootElement);

  flushSync(() => {
    root.render(
      <h1 style={{
        color: 'red',
        background: 'white',
        padding: '50px',
        fontSize: '40px'
      }}>
        REACT RENDER SUCCESSFUL!
      </h1>
    );
  });

  console.log('Rendered HTML:', rootElement.innerHTML);

} catch (error) {
  console.error('REACT RENDER ERROR:', error);
}