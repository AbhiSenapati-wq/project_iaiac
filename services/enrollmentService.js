import axios from "../src/api/axios.js";
const API = "/enrollments";

export const enroll = async (courseId) => (await axios.post(API, { course: courseId })).data;
export const getMyEnrollments = async () => (await axios.get(`${API}/my`)).data;
export const getAllEnrollments = async () => (await axios.get(API)).data;
export const updateEnrollmentStatus = async (id, status) => (await axios.patch(`${API}/${id}/status`, { status })).data;
