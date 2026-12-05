import { vi } from 'vitest';
import type { Db } from '#prisma/db.js';
import { TripRepository } from '#repositories';
import type { Stub } from '../stub.interface.js';

export class TripRepositoryStub
  extends TripRepository
  implements Stub<TripRepository>
{
  constructor() {
    super({ db: {} as Db });
  }

  findMany = vi.fn<TripRepository['findMany']>();
  findById = vi.fn<TripRepository['findById']>();
  create = vi.fn<TripRepository['create']>();
  update = vi.fn<TripRepository['update']>();
}
