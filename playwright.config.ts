import { defineConfig } from '@playwright/test';

const hostUrl = 'http://localhost:3000';
const remoteEntryUrl = 'http://localhost:3001/remoteEntry.js';

export default defineConfig({
  testDir: './tests',
  use: { baseURL: hostUrl },
  webServer: [
    {
      command: 'pnpm --filter @workspace/host preview',
      url: hostUrl,
    },
    {
      command: 'pnpm --filter @workspace/todo-form preview',
      url: remoteEntryUrl,
    },
  ],
});
