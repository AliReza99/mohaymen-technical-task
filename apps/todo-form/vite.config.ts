import { federation } from '@module-federation/vite';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { version as reactVersion } from 'react';
import { version as reactDomVersion } from 'react-dom';
import { defineConfig } from 'vite';
import { productionOutput } from '../../tooling/productionOutput.ts';

const port = 3001;

export default defineConfig(({ command }) => ({
  plugins: [
    react(),
    tailwindcss(),
    federation({
      name: 'todoForm',
      filename: 'remoteEntry.js',
      hostInitInjectLocation: 'entry',
      dts: command === 'build' ? false : undefined,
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
    productionOutput(reactVersion, reactDomVersion),
  ],
  server: {
    origin: `http://localhost:${port}`,
    port,
    strictPort: true,
  },
  preview: { port, strictPort: true },
}));
