import { federation } from '@module-federation/vite';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const port = 3001;

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    federation({
      name: 'todoForm',
      filename: 'remoteEntry.js',
      hostInitInjectLocation: 'entry',
      dev: { remoteHmr: 'full-reload' },
      exposes: {
        './AddTodo': './src/components/AddTodo/index.ts',
        './EditTodo': './src/components/EditTodo/index.ts',
      },
      shared: {
        react: { singleton: true },
        'react/': { singleton: true },
      },
    }),
  ],
  server: {
    origin: `http://localhost:${port}`,
    port,
    strictPort: true,
  },
  preview: { port, strictPort: true },
});
