import React from 'react';
import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';

const rootElement = document.getElementById('root');

const root = createRoot(rootElement);

flushSync(() => {
  root.render(
    <h1 style={{ color: 'red', background: 'white', padding: '50px' }}>
      REACT RENDER TEST
    </h1>
  );
});

console.log('Rendered HTML:', rootElement.innerHTML);