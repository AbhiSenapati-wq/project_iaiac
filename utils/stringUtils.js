export const capitalize = (str) => str?.charAt(0).toUpperCase() + str?.slice(1);
export const camelToTitle = (str) => str?.replace(/([A-Z])/g, " $1").trim();
export const truncate = (str, n = 80) => str?.length > n ? str.slice(0, n) + "..." : str;
