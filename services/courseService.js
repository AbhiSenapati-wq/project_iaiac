import axios from "../src/api/axios.js";
const API = "/courses";

export const getAllCourses = async (params) => (await axios.get(API, { params })).data;
export const getCourseBySlug = async (slug) => (await axios.get(`${API}/${slug}`)).data;
export const createCourse = async (data) => (await axios.post(API, data)).data;
export const updateCourse = async (id, data) => (await axios.put(`${API}/${id}`, data)).data;
export const deleteCourse = async (id) => (await axios.delete(`${API}/${id}`)).data;
