interface AtlasPoint {
  x: number;
  y: number;
}

interface AtlasArea extends AtlasPoint {
  w: number;
  h: number;
}

// Positions are measured as percentages of the uncropped image.
export const anatomyAreas: Record<string, AtlasArea[]> = {
  dermatitis: [
    { x: 19.5, y: 55.1, w: 8, h: 5.2 },
    { x: 76.8, y: 55.2, w: 8, h: 5.2 },
  ],
  rhinitis: [{ x: 49.8, y: 12.5, w: 8, h: 5 }],
  conjunctivitis: [
    { x: 45.7, y: 10.1, w: 4.6, h: 2.2 },
    { x: 54, y: 10.1, w: 4.6, h: 2.2 },
  ],
  urticaria: [
    { x: 15.4, y: 63.8, w: 10, h: 8.5 },
    { x: 82.6, y: 65.3, w: 10, h: 9 },
    { x: 62.5, y: 69, w: 10, h: 7 },
  ],
  asthma: [
    { x: 40.2, y: 40.8, w: 15, h: 17 },
    { x: 58.8, y: 41.3, w: 14.5, h: 17 },
  ],
  angioedema: [
    { x: 49.8, y: 16.9, w: 8.5, h: 3.2 },
    { x: 49.9, y: 24.4, w: 8, h: 6 },
  ],
  anaphylaxis: [
    { x: 49.9, y: 24.4, w: 8, h: 6 },
    { x: 40.2, y: 40.8, w: 13, h: 15 },
    { x: 55.3, y: 47, w: 10, h: 10 },
    { x: 49.5, y: 64.7, w: 22, h: 12 },
    { x: 79.6, y: 57.7, w: 9, h: 8 },
  ],
};

export const roomPositions: Record<string, AtlasPoint> = {
  bed: { x: 24, y: 40 },
  window: { x: 84, y: 43 },
  rug: { x: 28, y: 75 },
  pet: { x: 64, y: 38 },
  cabinet: { x: 86, y: 84 },
};
