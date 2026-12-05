import { CampsiteController, Controller, TripController } from '#controllers';
import { CampsiteService, TripService } from '#services';
import { App } from '#src/app.js';
import { CampsiteRepositoryStub } from '#test/stubs/repositories/campsite.repository.js';
import { GoCampingProviderStub } from '#test/stubs/providers/gocamping.provider.js';
import { TripRepositoryStub } from '#test/stubs/repositories/trip.repository.js';

export function createTestApp() {
  const tripRepository = new TripRepositoryStub();
  const campsiteRepository = new CampsiteRepositoryStub();
  const goCampingProvider = new GoCampingProviderStub();

  const tripService = new TripService({ tripRepository });
  const campsiteService = new CampsiteService({
    goCampingProvider,
    campsiteRepository,
  });
  const tripController = new TripController({ tripService });
  const campsiteController = new CampsiteController({ campsiteService });
  const controller = new Controller({ campsiteController, tripController });
  const app = new App(controller).app;

  return { app, tripRepository };
}
