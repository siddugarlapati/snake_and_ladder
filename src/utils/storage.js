const KEY = 'mathCityBuilder';
const TYPES = new Set(['house', 'tree', 'road', 'lake', 'school', 'park']);
export const GRID_COLS = 16;
export const GRID_ROWS = 12;
export const CAPACITY = GRID_COLS * GRID_ROWS;

export function normalizeProgress(value) {
  const grade = Number.isInteger(value?.grade) && value.grade >= 1 && value.grade <= 12 ? value.grade : 1;
  const occupied = new Set();
  const cityData = [];
  for (const building of Array.isArray(value?.cityData) ? value.cityData : []) {
    if (!Number.isInteger(building?.x) || building.x < 0 || building.x >= GRID_COLS ||
        !Number.isInteger(building?.y) || building.y < 0 || building.y >= GRID_ROWS ||
        !TYPES.has(building?.type)) continue;
    const key = building.x + ',' + building.y;
    if (!occupied.has(key)) {
      occupied.add(key);
      cityData.push({ x: building.x, y: building.y, type: building.type });
    }
  }
  return { grade, score: cityData.length, cityData };
}

export const storage = {
  saveProgress(grade, score, cityData) {
    try {
      localStorage.setItem(KEY, JSON.stringify(normalizeProgress({ grade, score, cityData })));
      return true;
    } catch { return false; }
  },
  loadProgress() {
    try {
      const raw = localStorage.getItem(KEY);
      return raw ? normalizeProgress(JSON.parse(raw)) : null;
    } catch { return null; }
  },
  clearProgress() {
    try { localStorage.removeItem(KEY); return true; } catch { return false; }
  }
};
