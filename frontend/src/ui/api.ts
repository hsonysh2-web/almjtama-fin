import axios from "axios";

// تحديد إذا كنا نعمل محليًا أو على الإنترنت
const isLocal =
  window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1";

// تحديد رابط الـ API حسب البيئة
const API_BASE = isLocal
  ? import.meta.env.VITE_API_BASE || "http://localhost:4100/api"
  : "https://almujtama-backend.onrender.com/api"; // 🔹 غيّر هذا إلى رابط السيرفر الحقيقي بعد النشر

// إنشاء عميل axios
export const api = axios.create({
  baseURL: API_BASE,
});

// إضافة التوكن تلقائيًا إن وجد
api.interceptors.request.use((cfg) => {
  const token = localStorage.getItem("token");
  if (token) cfg.headers.Authorization = `Bearer ${token}`;
  return cfg;
});

export default api;
