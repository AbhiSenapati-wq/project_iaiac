export const formatCurrency = (amount) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(amount);
export const formatNumber = (num) => new Intl.NumberFormat("en-IN").format(num);
export const formatDate = (date) => new Date(date).toLocaleDateString("en-IN");
export const formatDateTime = (date) => new Date(date).toLocaleString("en-IN");
