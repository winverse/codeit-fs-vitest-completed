# codeit-fs-vitest-starter

`39. Express에서 Vitest로 테스트하기` 토픽의 누적 시작 코드입니다. 앞 토픽에서 완성한 Users API를 바탕으로 서비스 단위 테스트와 HTTP 통합 테스트를 작성합니다.

학생용 공개 저장소는 [winverse/codeit-fs-vitest-starter](https://github.com/winverse/codeit-fs-vitest-starter)입니다.

## 시작 상태

- Express, Prisma, Zod와 tsyringe로 만든 Users API가 준비되어 있습니다.
- Vitest와 Vite의 Node.js 테스트 설정은 준비되어 있고 테스트 파일은 아직 없습니다.
- Supertest, Vitest용 Prisma deep mock과 coverage provider는 필요한 장에서 추가합니다.
- PostgreSQL 연결은 Vitest 단위 테스트와 HTTP 통합 테스트에 필요하지 않습니다.

## 진행 방식

- 같은 clone에서 테스트를 누적해 작성합니다.
- 주로 `test/` 아래에 테스트와 helper·fixture를 만들고, 마지막 장에서 `vitest.config.ts`의 coverage 설정을 수정합니다.
- 애플리케이션 소스와 테스트 실행 설정은 제공되며, 첫 강의에서 스키마 테스트를 새로 만드는 것부터 시작합니다.

## 시작 확인

```bash
git clone https://github.com/winverse/codeit-fs-vitest-starter.git
cd codeit-fs-vitest-starter
pnpm install --frozen-lockfile
pnpm run typecheck
```

`typecheck`가 오류 없이 끝나면 시작 준비가 완료된 것입니다. 아직 `test/` 폴더가 없는 상태가 정상입니다.

서버를 직접 실행하려면 `env/.env.example`을 `env/.env.development`로 복사하고 실제 개발 데이터베이스 URL을 입력합니다. 강의의 Vitest 경로에서는 운영 자격 증명을 사용하지 않습니다.
