import { beforeEach, describe, expect, test } from 'vitest';
import { mockDeep, mockReset } from 'vitest-mock-extended';
import type { Db } from '#prisma/db.js';
import { CampsiteRepository } from '#repositories';
import { greenForestData, greenForestRow } from '#test/fixtures/campsites.js';

describe('CampsiteRepository', () => {
  const db = mockDeep<Db>();
  const campsites = db.orm.public.Campsite;
  let repository: CampsiteRepository;

  beforeEach(() => {
    mockReset(db);
    repository = new CampsiteRepository({ db });
  });

  test('upsertByContentId는 contentId가 같은 캠핑장을 고치도록 조건을 전달한다', async () => {
    campsites.upsert.mockResolvedValue(greenForestRow);

    await repository.upsertByContentId(greenForestData);

    expect(campsites.upsert).toHaveBeenCalledWith({
      create: greenForestData,
      update: greenForestData,
      conflictOn: { contentId: '900001' },
    });
  });
});
