import axios from "../src/api/axios.js";

const API = "/enquiry";
const CONTACT_API = "/contact";

export const submitEnquiry = async (data) => (await axios.post(API, data)).data;
export const sendEnquiryOTP = async (phone) => (await axios.post(`${API}/send-otp`, { phone })).data;
export const resendEnquiryOTP = async (phone) => (await axios.post(`${API}/resend-otp`, { phone })).data;
export const verifyEnquiryOTP = async (phone, otp) => (await axios.post(`${API}/verify-otp`, { phone, otp })).data;
export const submitEnquiryWithOTP = async (data) => (await axios.post(`${API}/with-otp`, data)).data;
export const requestBrochureOTP = async (phone) => (await axios.post(`${API}/brochure-otp`, { phone })).data;
export const verifyBrochureOTP = async (phone, otp) => (await axios.post(`${API}/verify-brochure-otp`, { phone, otp })).data;
export const submitContact = async (data) => (await axios.post(CONTACT_API, data)).data;
export const downloadBrochure = async (data) => (await axios.post(`${API}/brochure`, data)).data;
export const requestBrochure = async (data) => (await axios.post(`${API}/brochure`, data)).data;
export const subscribeNewsletter = async (email) => (await axios.post(`${API}/newsletter`, { email })).data;
export const getEnquiries = async () => (await axios.get(API)).data;
export const updateEnquiryStatus = async (id, status) => (await axios.patch(`${API}/${id}/status`, { status })).data;
export const deleteEnquiry = async (id) => (await axios.delete(`${API}/${id}`)).data;
