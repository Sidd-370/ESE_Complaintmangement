import axios from "axios";

const rawBaseURL =
  import.meta.env.VITE_API_URL ||
  "http://localhost:5000/api";

const normalizedBaseURL =
  rawBaseURL.replace(/\/$/, "");

const API = axios.create({
  baseURL: normalizedBaseURL.endsWith(
    "/api"
  )
    ? normalizedBaseURL
    : `${normalizedBaseURL}/api`,
});

API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");

  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }

  return req;
});

API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
    }

    return Promise.reject(error);
  }
);

export default API;
