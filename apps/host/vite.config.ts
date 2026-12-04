import { federation } from '@module-federation/vite';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { version as reactVersion } from 'react';
import { version as reactDomVersion } from 'react-dom';
import { defineConfig, loadEnv } from 'vite';
import { productionOutput } from '../../tooling/productionOutput.ts';

const port = 3000;

export default defineConfig(({ mode }) => {
  const { VITE_TODO_FORM_REMOTE_URL } = loadEnv(mode, import.meta.dirname);

  return {
    plugins: [
      react(),
      tailwindcss(),
      federation({
        name: 'host',
        hostInitInjectLocation: 'entry',
        dts: false,
        dev: { remoteHmr: 'full-reload' },
        remotes: {
          todoForm: {
            name: 'todoForm',
            type: 'module',
            entry: VITE_TODO_FORM_REMOTE_URL || 'http://localhost:3001/remoteEntry.js',
          },
        },
        shareStrategy: 'loaded-first',
        shared: {
          react: { singleton: true },
          'react/': { singleton: true },
        },
      }),
      productionOutput(reactVersion, reactDomVersion),
    ],
    resolve: { tsconfigPaths: true },
    server: { port, strictPort: true },
    preview: { port, strictPort: true },
  };
});
