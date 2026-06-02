export const RECENTLY_VIEWED_KEY = "recentlyViewedProducts";

export const readJsonStorage = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

export const writeJsonStorage = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
};

export const trackRecentlyViewed = (product) => {
  if (!product?.id) return;

  const items = readJsonStorage(RECENTLY_VIEWED_KEY, []);
  const next = [product, ...items.filter((item) => item.id !== product.id)].slice(0, 8);
  writeJsonStorage(RECENTLY_VIEWED_KEY, next);
};

export const getRecentlyViewed = () => readJsonStorage(RECENTLY_VIEWED_KEY, []);
