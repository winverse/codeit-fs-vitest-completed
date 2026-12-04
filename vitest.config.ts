import { defineConfig } from 'vitest/config';

process.loadEnvFile('./env/.env.test');

export default defineConfig({
  test: {
    include: ['test/**/*.test.ts'],
    coverage: {
      include: ['src/**/*.ts'],
      exclude: [
        'src/main.ts',
        'src/scripts/**',
        'src/config/**',
        'src/prisma/**',
        'src/interfaces/**',
        'src/**/index.ts',
      ],
    },
  },
});
