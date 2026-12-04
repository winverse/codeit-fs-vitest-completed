import type { TripRow, TripWithCampsite } from '#interfaces';

export const wishTrip: TripWithCampsite = {
  id: 1,
  campsiteId: 3,
  people: 2,
  status: 'wish',
  rating: null,
  memo: '장작 챙기기',
  createdAt: '2026-11-01T09:00:00.000Z',
  campsite: { id: 3, name: '초록숲 캠핑장', imageUrl: null },
};

export const bookedTrip: TripWithCampsite = { ...wishTrip, status: 'booked' };

export const doneTrip: TripWithCampsite = { ...wishTrip, status: 'done' };

export const wishTripRow: TripRow = {
  id: 1,
  campsiteId: 3,
  people: 2,
  status: 'wish',
  rating: null,
  memo: '장작 챙기기',
  createdAt: '2026-11-01T09:00:00.000Z',
};
