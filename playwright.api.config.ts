
import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  testMatch: '**/*.api.spec.ts',

  use: {
    baseURL: 'https://reqres.in',

    // extraHTTPHeaders: {
    //   'x-api-key': process.env.REQRES_API_KEY || 'YOUR_API_KEY'
    // }
  },

  reporter: 'list',
});
