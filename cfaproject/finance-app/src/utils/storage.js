export function getData(key, fallback) {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : fallback;
    } catch (e) {
      return fallback;
    }
  }
  
  export function saveData(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }