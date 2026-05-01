import axios from "../src/api/axios.js";
const API = "/students";

export const getStudentProfile = async () => (await axios.get(`${API}/profile`)).data;
export const updateStudentProfile = async (data) => (await axios.put(`${API}/profile`, data)).data;
export const getAllStudents = async () => (await axios.get(API)).data;
