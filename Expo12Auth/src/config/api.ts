import axios from "axios";

const api = axios.create({
  baseURL: "http://192.168.29.62/api",
  timeout: 10000,
});

export default api;