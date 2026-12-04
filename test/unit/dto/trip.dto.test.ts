import { expect, test } from 'vitest';
import { createTripSchema } from '#src/controllers/trip/dto/index.js';

test('유효한 캠핑 계획 입력은 검증을 통과한다', () => {
  const result = createTripSchema.safeParse({
    campsiteId: 1,
    people: 2,
    memo: '장작 챙기기',
  });

  expect(result.success).toBe(true);
});

test.each([
  {
    name: '인원이 최대 인원보다 많은 경우',
    input: { campsiteId: 1, people: 9 },
  },
  {
    name: '캠핑장 id가 1보다 작은 경우',
    input: { campsiteId: 0, people: 2 },
  },
  {
    name: '메모가 200자보다 긴 경우',
    input: { campsiteId: 1, people: 2, memo: '가'.repeat(201) },
  },
])('$name 검증에 실패한다', ({ input }) => {
  const result = createTripSchema.safeParse(input);

  expect(result.success).toBe(false);
});
