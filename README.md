# codeit-fs-vitest-completed

캠핑 플래너 서버에 Vitest로 테스트를 더한 완성 코드입니다. 앞 토픽 `Express에 TypeScript 적용하기`에서 완성한 서버에 서비스 단위 테스트, HTTP 통합 테스트, Prisma 리포지토리 테스트, 테스트용 PostgreSQL 데이터베이스를 쓰는 E2E 테스트를 차례로 추가한 결과입니다.

## 구성

- `src/`의 애플리케이션 코드는 앞 토픽에서 완성한 코드와 같습니다.
- 테스트는 실행 범위에 따라 `test/` 아래 폴더로 나눕니다.
  - `test/unit/`: 스키마·서비스·리포지토리를 직접 호출하는 단위 테스트
  - `test/integration/`: Supertest로 Express 앱에 요청을 보내는 HTTP 통합 테스트
  - `test/e2e/`: 테스트용 데이터베이스까지 실제로 쓰는 E2E 테스트(`.e2e.ts`)
  - `test/fixtures/`는 고정 데이터, `test/stubs/`는 테스트 대역(대신하는 클래스의 `src` 폴더에 맞춰 `repositories/`·`providers/`로 나눔), `test/helpers/`는 통합 테스트용 앱 조립 함수입니다.
- `vitest.config.ts`는 `env/.env.test`를 읽고, `test/` 아래의 `.test.ts` 파일을 실행하며, 커버리지를 측정할 소스 범위를 정합니다.
- `vitest.e2e.config.ts`는 `env/.env.test`를 읽고, `test/e2e/` 아래의 `.e2e.ts` 파일만 실행합니다. `DATABASE_URL`의 데이터베이스 이름이 `_test`로 끝나지 않으면 테스트를 시작하지 않습니다.

## 실행

```bash
pnpm install
cp env/.env.example env/.env.test
pnpm typecheck
pnpm test
pnpm test --coverage
```

`env/.env.test`를 만든 뒤 `DATABASE_URL`의 사용자와 비밀번호를 자신의 PostgreSQL에 맞게 바꾸고, 데이터베이스 이름을 `camping_planner_test`로 바꿉니다. `pnpm test`는 데이터베이스 없이 단위·통합 테스트를 실행합니다. 단위 테스트만 실행하려면 `pnpm test:unit`, 통합 테스트만 실행하려면 `pnpm test:integration`을 씁니다.

E2E 테스트는 PostgreSQL에 `camping_planner_test` 데이터베이스를 만든 뒤 실행합니다. 처음 한 번은 테이블을 만들어야 합니다.

```bash
pnpm prisma:init:test
pnpm test:e2e
```
