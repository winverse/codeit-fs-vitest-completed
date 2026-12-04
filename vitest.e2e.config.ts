import { defineConfig } from 'vitest/config';

process.loadEnvFile('./env/.env.test');

if (!process.env.DATABASE_URL?.endsWith('_test')) {
  throw new Error(
    'E2E 테스트는 이름이 _test로 끝나는 데이터베이스에서만 실행합니다.',
  );
}

export default defineConfig({
  test: {
    include: ['test/e2e/**/*.e2e.ts'],
  },
});
