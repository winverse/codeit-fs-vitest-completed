import { beforeEach, describe, expect, test } from 'vitest';
import { ERROR_MESSAGE } from '#constants';
import { TripService } from '#services';
import { bookedTrip, doneTrip, wishTrip } from '#test/fixtures/trips.js';
import { TripRepositoryStub } from '#test/stubs/repositories/trip.repository.js';

describe('TripService.getTrip', () => {
  test('리포지토리가 돌려준 캠핑 계획을 그대로 돌려준다', async () => {
    const tripRepository = new TripRepositoryStub();
    const service = new TripService({ tripRepository });
    tripRepository.findById.mockResolvedValue(wishTrip);

    const result = await service.getTrip(1);

    expect(result).toEqual(wishTrip);
    expect(tripRepository.findById).toHaveBeenCalledWith(1);
  });
});

describe('TripService.updateTrip', () => {
  let tripRepository: TripRepositoryStub;
  let service: TripService;

  beforeEach(() => {
    tripRepository = new TripRepositoryStub();
    service = new TripService({ tripRepository });
  });

  test('허용된 상태로 바꾸면 현재 상태를 조건으로 수정하고 바뀐 계획을 돌려준다', async () => {
    tripRepository.findById
      .mockResolvedValueOnce(wishTrip)
      .mockResolvedValueOnce(bookedTrip);
    tripRepository.update.mockResolvedValue(1);

    const result = await service.updateTrip(1, { status: 'booked' });

    expect(result).toEqual(bookedTrip);
    expect(tripRepository.update).toHaveBeenCalledWith(1, 'wish', {
      status: 'booked',
    });
  });

  test('허용되지 않은 상태로 바꾸면 수정 작업을 시작하지 않는다', async () => {
    tripRepository.findById.mockResolvedValue(doneTrip);

    await expect(service.updateTrip(1, { status: 'booked' })).rejects.toThrow(
      ERROR_MESSAGE.TRIP_STATUS_CHANGE_NOT_ALLOWED,
    );
    expect(tripRepository.update).not.toHaveBeenCalled();
  });
});
