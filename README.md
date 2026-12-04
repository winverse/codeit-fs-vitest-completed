# codeit-fs-vitest-starter

`Express에서 Vitest로 테스트하기` 토픽의 누적 시작 코드입니다. 앞 토픽 `Express에 TypeScript 적용하기`에서 완성한 캠핑 플래너 서버에 Vitest로 서비스 단위 테스트, HTTP 통합 테스트, Prisma 리포지토리 테스트, 테스트용 PostgreSQL 데이터베이스를 쓰는 E2E 테스트를 차례로 추가합니다.

학생용 공개 저장소는 [winverse/codeit-fs-vitest-starter](https://github.com/winverse/codeit-fs-vitest-starter)입니다.

## 시작 상태

- Express, Prisma, Zod와 awilix로 만든 캠핑 플래너 서버가 준비되어 있습니다. `src/`의 코드는 앞 토픽에서 완성한 코드와 같습니다.
- 앞 토픽의 완성 코드에 테스트를 위한 설정만 더했습니다.
  - `tsconfig.json`이 `test/` 폴더의 TypeScript 파일도 타입 검사합니다.
  - `env/.env.test.example`에 테스트 실행에 사용할 환경 변수의 예시가 있습니다. 데이터베이스 이름은 개발 데이터베이스와 다른 `camping_planner_test`입니다. 교재를 따라 이 파일을 복사해 `env/.env.test`를 만들고 사용자와 비밀번호를 바꿉니다.
  - `.gitignore`가 테스트 커버리지 결과 폴더 `coverage`와 직접 만든 `env/.env.test`를 Git과 Prettier 검사 대상에서 뺍니다.
- Vitest와 테스트 파일은 아직 없습니다.

## 진행 방식

- 같은 clone에서 테스트를 누적해 작성합니다.
- 테스트는 `test/` 아래에 만들고, 고정 데이터는 `test/fixtures/`, 테스트 대역은 `test/stubs/`에 둡니다. `package.json`의 테스트 명령과 Vitest 설정 파일(`vitest.config.ts`, `vitest.e2e.config.ts`)도 추가·수정합니다.
- `src/`의 애플리케이션 코드는 테스트를 작성하는 동안 수정하지 않습니다.

## 시작 확인

```bash
git clone https://github.com/winverse/codeit-fs-vitest-starter.git
cd codeit-fs-vitest-starter
pnpm install --frozen-lockfile
pnpm run typecheck
```

`typecheck`가 오류 없이 끝나면 시작 준비가 완료된 것입니다. 아직 `test/` 폴더와 `vitest.config.ts`가 없는 상태가 정상입니다.

서버를 직접 실행하려면 앞 토픽과 같이 `env/.env.example`을 복사해 `env/.env.development`를 만들고 데이터베이스와 고캠핑 API 인증키를 준비합니다.
