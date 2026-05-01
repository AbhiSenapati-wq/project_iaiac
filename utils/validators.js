export const isEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
export const isPhone = (phone) => /^[6-9]\d{9}$/.test(phone);
export const isRequired = (val) => val !== null && val !== undefined && val !== "";
export const isStrongPassword = (pwd) => pwd.length >= 8;
