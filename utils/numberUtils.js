export const clamp = (val, min, max) => Math.min(Math.max(val, min), max);
export const percentage = (part, total) => total ? Math.round((part / total) * 100) : 0;
export const formatK = (num) => num >= 1000 ? (num / 1000).toFixed(1) + "k" : num;
