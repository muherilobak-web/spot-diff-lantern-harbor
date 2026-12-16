// The scene catalog: each illustrated place with its twelve hidden changes.
import { drawHarborScene, HARBOR_DIFFERENCES } from './scene-harbor.js';
import { drawMarketScene, MARKET_DIFFERENCES } from './scene-market.js';
import { drawStationScene, STATION_DIFFERENCES } from './scene-station.js';

export const SCENE_CATALOG = [
  {
    id: 'harbor',
    title: 'Lantern Harbor',
    subtitle: 'Twin dusk over the water',
    timeLimitSeconds: 180,
    drawScene: drawHarborScene,
    differences: HARBOR_DIFFERENCES,
  },
  {
    id: 'market',
    title: 'Night Market Row',
    subtitle: 'Lanterns, noodles and sweets',
    timeLimitSeconds: 165,
    drawScene: drawMarketScene,
    differences: MARKET_DIFFERENCES,
  },
  {
    id: 'station',
    title: 'Mountain Station Dawn',
    subtitle: 'The first train up the pass',
    timeLimitSeconds: 150,
    drawScene: drawStationScene,
    differences: STATION_DIFFERENCES,
  },
];

export function findDifferenceAtPoint(scene, x, y) {
  let bestMatch = null;
  let bestDistance = Infinity;
  for (const difference of scene.differences) {
    const distance = Math.hypot(x - difference.x, y - difference.y);
    if (distance <= difference.radius && distance < bestDistance) {
      bestMatch = difference;
      bestDistance = distance;
    }
  }
  return bestMatch;
}
