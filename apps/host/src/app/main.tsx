import '@fontsource-variable/inter';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import '@/styles/globals.css';

const root = document.getElementById('todo-app');

if (!root) {
  throw new Error('Missing the "todo-app" element');
}

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>
);
