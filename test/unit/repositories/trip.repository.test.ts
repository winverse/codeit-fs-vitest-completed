import { beforeEach, describe, expect, test } from 'vitest';
import { mockDeep, mockReset } from 'vitest-mock-extended';
import type { Db } from '#prisma/db.js';
import { TripRepository } from '#repositories';
import { wishTripRow } from '#test/fixtures/trips.js';

describe('TripRepository', () => {
  const db = mockDeep<Db>();
  const trips = db.orm.public.Trip;
  let repository: TripRepository;

  beforeEach(() => {
    mockReset(db);
    repository = new TripRepository({ db });
  });

  test('create는 받은 캠핑 계획 데이터를 그대로 전달한다', async () => {
    trips.create.mockResolvedValue(wishTripRow);

    await repository.create({ campsiteId: 3, people: 2, memo: '장작 챙기기' });

    expect(trips.create).toHaveBeenCalledWith({
      campsiteId: 3,
      people: 2,
      memo: '장작 챙기기',
    });
  });
});
