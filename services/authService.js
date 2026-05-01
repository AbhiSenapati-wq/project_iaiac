import axios from "../src/api/axios.js";
const API = "/auth";

export const register = async (data) => (await axios.post(`${API}/register`, data)).data;
export const login = async (data) => (await axios.post(`${API}/login`, data)).data;
export const logout = async () => (await axios.post(`${API}/logout`)).data;
export const getMe = async () => (await axios.get(`${API}/me`)).data;
export const forgotPassword = async (email) => (await axios.post(`${API}/forgot-password`, { email })).data;
export const resetPassword = async (data) => (await axios.post(`${API}/reset-password`, data)).data;
export const verifyOTP = async (data) => (await axios.post(`${API}/verify-otp`, data)).data;
