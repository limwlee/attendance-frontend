import axios from "axios";

// const API_BASE_URL = "http://192.168.100.5:8000";
const API_BASE_URL = "https://attendence-backend-1-qo3l.onrender.com";

export const api = axios.create({
  baseURL: `${API_BASE_URL}/api`,
  timeout: 10000,
});
