import axios from "../src/api/axios.js";

export const checkBackendHealth = async () => {
  try {
    const res = await axios.get("/");
    return { healthy: true, data: res.data };
  } catch {
    return { healthy: false };
  }
};

export default axios;
