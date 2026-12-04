import { beforeEach, describe, expect, test } from 'vitest';
import request from 'supertest';
import { doneTrip, wishTrip, wishTripRow } from '#test/fixtures/trips.js';
import { createTestApp } from '#test/helpers/create-test-app.js';

describe('캠핑 플래너 API', () => {
  let environment: ReturnType<typeof createTestApp>;

  beforeEach(() => {
    environment = createTestApp();
  });

  test('GET /api/ping은 애플리케이션의 연결 상태를 반환한다', async () => {
    const response = await request(environment.app).get('/api/ping');

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ message: 'ok' });
  });

  test('POST /api/trips는 유효한 캠핑 계획 생성 요청에 201로 응답한다', async () => {
    environment.tripRepository.create.mockResolvedValue(wishTripRow);
    environment.tripRepository.findById.mockResolvedValue(wishTrip);

    const response = await request(environment.app).post('/api/trips').send({
      campsiteId: 3,
      people: 2,
      memo: '장작 챙기기',
    });

    expect(response.status).toBe(201);
    expect(response.body).toEqual({
      id: 1,
      campsite: { id: 3, name: '초록숲 캠핑장', imageUrl: null },
      people: 2,
      status: 'wish',
      rating: null,
      memo: '장작 챙기기',
      allowedNextStatuses: ['booked', 'canceled'],
    });
    expect(environment.tripRepository.create).toHaveBeenCalledWith({
      campsiteId: 3,
      people: 2,
      memo: '장작 챙기기',
    });
  });

  test('POST /api/trips는 잘못된 본문을 400으로 차단한다', async () => {
    const response = await request(environment.app).post('/api/trips').send({
      campsiteId: 3,
      people: 9,
    });

    expect(response.status).toBe(400);
    expect(response.body).toMatchObject({
      success: false,
      message: '입력값 검증에 실패했습니다.',
    });
    expect(environment.tripRepository.create).not.toHaveBeenCalled();
    expect(environment.tripRepository.findById).not.toHaveBeenCalled();
  });

  test('PATCH /api/trips/:id는 허용되지 않은 상태 변경에 409로 응답한다', async () => {
    environment.tripRepository.findById.mockResolvedValue(doneTrip);

    const response = await request(environment.app)
      .patch('/api/trips/1')
      .send({ status: 'booked' });

    expect(response.status).toBe(409);
    expect(response.body).toEqual({
      success: false,
      message: '허용되지 않은 상태 변경입니다.',
    });
    expect(environment.tripRepository.findById).toHaveBeenCalledWith(1);
  });
});
