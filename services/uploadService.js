import axios from "../src/api/axios.js";
const API = "/upload";

export const uploadImage = async (file) => {
  const formData = new FormData();
  formData.append("file", file);
  return (await axios.post(`${API}/image`, formData, { headers: { "Content-Type": "multipart/form-data" } })).data;
};

export const uploadMultiple = async (files) => {
  const formData = new FormData();
  files.forEach(f => formData.append("files", f));
  return (await axios.post(`${API}/multiple`, formData, { headers: { "Content-Type": "multipart/form-data" } })).data;
};
