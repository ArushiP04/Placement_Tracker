import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api", // your backend URL
});

// Attach token automatically
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

// LOGIN
export const loginUser = (data) => API.post("/auth/login", data);

// REGISTER
export const registerUser = (data) => API.post("/auth/register", data);

export default API;

// const api = axios.create({
//   baseURL: "http://localhost:5000/api"
// });

// // 🔥 Automatically attach token to every request
// api.interceptors.request.use((req) => {
//   const token = localStorage.getItem("token");

//   if (token) {
//     req.headers.Authorization = `Bearer ${token}`;
//   }

//   return req;
// });

// export default api;
// import axios from "axios";

// const API = axios.create({
//   baseURL: "http://localhost:8080", // your backend URL
// });

// // Attach token automatically
// API.interceptors.request.use((req) => {
//   const token = localStorage.getItem("token");
//   if (token) {
//     req.headers.Authorization = `Bearer ${token}`;
//   }
//   return req;
// });

// // LOGIN
// export const loginUser = (data) => API.post("/auth/login", data);

// // REGISTER
// export const registerUser = (data) => API.post("/auth/register", data);

// export default API;