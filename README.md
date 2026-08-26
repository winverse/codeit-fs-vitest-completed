# codeit-fs-vitest-starter

`38. Express에서 Vitest로 테스트하기` 과정의 누적 시작 코드입니다.

학생용 공개 저장소는 [winverse/codeit-fs-vitest-starter](https://github.com/winverse/codeit-fs-vitest-starter)입니다.

## 시작 상태

- Node.js 26, TypeScript 7과 pnpm 11을 사용합니다.
- Express 5, Prisma 7, Zod와 tsyringe로 만든 Users API가 준비되어 있습니다.
- Vitest와 Vite의 Node.js 테스트 설정은 준비되어 있고 테스트 파일은 아직 없습니다.
- Supertest, Vitest용 Prisma deep mock과 coverage provider는 필요한 장에서 추가합니다.
- PostgreSQL 연결은 Vitest 단위 테스트와 HTTP 통합 테스트에 필요하지 않습니다.

## 시작 확인

```bash
git clone https://github.com/winverse/codeit-fs-vitest-starter.git
cd codeit-fs-vitest-starter
pnpm install --frozen-lockfile
pnpm run typecheck
```

서버를 직접 실행하려면 `env/.env.example`을 `env/.env.development`로 복사하고 실제 개발 데이터베이스 URL을 입력합니다. 강의의 Vitest 경로에서는 운영 자격 증명을 사용하지 않습니다.
