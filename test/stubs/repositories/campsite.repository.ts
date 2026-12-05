import { vi } from 'vitest';
import type { Db } from '#prisma/db.js';
import { CampsiteRepository } from '#repositories';
import type { Stub } from '../stub.interface.js';

export class CampsiteRepositoryStub
  extends CampsiteRepository
  implements Stub<CampsiteRepository>
{
  constructor() {
    super({ db: {} as Db });
  }

  findMany = vi.fn<CampsiteRepository['findMany']>();
  findById = vi.fn<CampsiteRepository['findById']>();
  upsertByContentId = vi.fn<CampsiteRepository['upsertByContentId']>();
}
