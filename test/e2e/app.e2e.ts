import { beforeEach, describe, expect, test } from 'vitest';
import request from 'supertest';
import { createContainer } from '#di';
import type { CampsiteRow } from '#interfaces';
import { App } from '#src/app.js';
import { greenForestData } from '#test/fixtures/campsites.js';

describe('캠핑 플래너 API E2E', () => {
  const { controller, db } = createContainer();
  const app = new App(controller).app;
  let campsite: CampsiteRow;

  beforeEach(async () => {
    await db.orm.public.Trip.where((t) => t.id.gt(0)).deleteAll();
    await db.orm.public.Campsite.where((c) => c.id.gt(0)).deleteAll();
    campsite = await db.orm.public.Campsite.create(greenForestData);
  });

  test('POST /api/trips로 만든 캠핑 계획은 GET /api/trips에서 다시 조회된다', async () => {
    const createResponse = await request(app).post('/api/trips').send({
      campsiteId: campsite.id,
      people: 2,
      memo: '장작 챙기기',
    });
    const listResponse = await request(app).get('/api/trips');

    expect(createResponse.status).toBe(201);
    expect(listResponse.body).toEqual([
      {
        id: createResponse.body.id,
        campsite: { id: campsite.id, name: '초록숲 캠핑장', imageUrl: null },
        people: 2,
        status: 'wish',
        rating: null,
        memo: '장작 챙기기',
        allowedNextStatuses: ['booked', 'canceled'],
      },
    ]);
  });

  test('PATCH /api/trips/:id가 허용되지 않은 상태 변경을 거부하면 저장된 상태가 바뀌지 않는다', async () => {
    const trip = await db.orm.public.Trip.create({
      campsiteId: campsite.id,
      people: 2,
      status: 'done',
    });

    const response = await request(app)
      .patch(`/api/trips/${trip.id}`)
      .send({ status: 'booked' });
    const listResponse = await request(app).get('/api/trips');

    expect(response.status).toBe(409);
    expect(response.body).toEqual({
      success: false,
      message: '허용되지 않은 상태 변경입니다.',
    });
    expect(listResponse.body).toMatchObject([{ id: trip.id, status: 'done' }]);
  });

  test('PATCH /api/trips/:id가 다녀오지 않은 계획의 별점을 거부하면 별점이 저장되지 않는다', async () => {
    const trip = await db.orm.public.Trip.create({
      campsiteId: campsite.id,
      people: 2,
      status: 'wish',
    });

    const response = await request(app)
      .patch(`/api/trips/${trip.id}`)
      .send({ rating: 5 });
    const listResponse = await request(app).get('/api/trips');

    expect(response.status).toBe(409);
    expect(response.body).toEqual({
      success: false,
      message: '별점은 다녀온 계획에만 남길 수 있습니다.',
    });
    expect(listResponse.body).toMatchObject([
      { id: trip.id, status: 'wish', rating: null },
    ]);
  });
});
