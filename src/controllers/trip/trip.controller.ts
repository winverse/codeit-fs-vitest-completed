import type { Request, Response } from 'express';
import { HTTP_STATUS } from '#constants';
import type { IdParams } from '#interfaces';
import { getValidated, validate } from '#middlewares';
import { idParamSchema } from '#schemas';
import type { TripService } from '#services';
import { BaseController } from '../base.controller.js';
import type {
  CreateTripInput,
  TripListQuery,
  UpdateTripInput,
} from './dto/index.js';
import {
  createTripSchema,
  toTripResponse,
  tripListQuerySchema,
  updateTripSchema,
} from './dto/index.js';

export class TripController extends BaseController {
  #tripService: TripService;

  constructor({ tripService }: { tripService: TripService }) {
    super();
    this.#tripService = tripService;
  }

  routes() {
    this.router.get('/', validate('query', tripListQuerySchema), (req, res) =>
      this.list(req, res),
    );
    this.router.post('/', validate('body', createTripSchema), (req, res) =>
      this.create(req, res),
    );
    this.router.patch(
      '/:id',
      validate('params', idParamSchema),
      validate('body', updateTripSchema),
      (req, res) => this.update(req, res),
    );
    return this.router;
  }

  async list(req: Request, res: Response) {
    const { status } = getValidated<TripListQuery>(req, 'query');
    const trips = await this.#tripService.listTrips(status);
    res.status(HTTP_STATUS.OK).json(trips.map(toTripResponse));
  }

  async create(req: Request, res: Response) {
    const body = getValidated<CreateTripInput>(req, 'body');
    const trip = await this.#tripService.createTrip(body);
    res.status(HTTP_STATUS.CREATED).json(toTripResponse(trip));
  }

  async update(req: Request, res: Response) {
    const { id } = getValidated<IdParams>(req, 'params');
    const body = getValidated<UpdateTripInput>(req, 'body');
    const trip = await this.#tripService.updateTrip(id, body);
    res.status(HTTP_STATUS.OK).json(toTripResponse(trip));
  }
}
