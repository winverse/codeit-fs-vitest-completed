import type { CampsiteData, CampsiteRow } from '#interfaces';

export const greenForestData: CampsiteData = {
  contentId: '900001',
  name: '초록숲 캠핑장',
  intro: '계곡 옆 소나무 숲에 있는 캠핑장',
  region: '강원도',
  city: '홍천군',
  address: '강원도 홍천군 초록숲길 1',
  industries: '일반야영장,자동차야영장',
  facilities: '전기,온수,샤워실',
  petAllowed: true,
  imageUrl: null,
};

export const greenForestRow: CampsiteRow = { id: 3, ...greenForestData };
