// 파일: vitest.config.ts
import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: {
    tsconfigPaths: true,
  },
  test: {
    environment: 'node',
    include: ['test/**/*.spec.ts'],
    setupFiles: ['reflect-metadata'],
    clearMocks: true,
    restoreMocks: true,
  },
});
