export const truncate = (str, n = 100) => str?.length > n ? str.slice(0, n) + "..." : str;
export const formatDate = (date) => new Date(date).toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" });
export const getInitials = (name) => name?.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2);
export const slugify = (text) => text.toLowerCase().replace(/\s+/g, "-").replace(/[^\w-]+/g, "");
