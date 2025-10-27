// LocalStorage utilities
export const storage = {
  saveProgress(grade, score, cityData) {
    const data = {
      grade,
      score,
      cityData,
      lastPlayed: new Date().toISOString()
    };
    localStorage.setItem('mathCityBuilder', JSON.stringify(data));
  },

  loadProgress() {
    const data = localStorage.getItem('mathCityBuilder');
    return data ? JSON.parse(data) : null;
  },

  clearProgress() {
    localStorage.removeItem('mathCityBuilder');
  }
};
