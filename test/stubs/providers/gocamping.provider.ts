import { vi } from 'vitest';
import { GoCampingProvider } from '#providers';
import type { Stub } from '../stub.interface.js';

export class GoCampingProviderStub
  extends GoCampingProvider
  implements Stub<GoCampingProvider>
{
  fetchCampsites = vi.fn<GoCampingProvider['fetchCampsites']>();
}
