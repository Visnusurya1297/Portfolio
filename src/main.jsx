import React from 'react';
import { createRoot, flushSync } from 'react-dom/client';

const rootElement = document.getElementById('root');

console.log('Root:', rootElement);

const root = createRoot(rootElement);

flushSync(() => {
  root.render(
    <h1 style={{ color: 'red', background: 'white', padding: '50px' }}>
      REACT RENDER TEST
    </h1>
  );
});

console.log('After render:', rootElement.innerHTML);