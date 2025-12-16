// src/utils/axiosConfig.js
import axios from "axios";


const BASE_URL = "http://localhost:5000/api"; // your backend base URL

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000, // 10 seconds
});

export default api;
export { BASE_URL };
