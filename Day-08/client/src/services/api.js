import axios from "axios";

const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:3000/api";

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

export const notesAPI = {
  getAll: () => apiClient.get("/notes"),
  create: (data) => apiClient.post("/notes", data),
  update: (id, data) => apiClient.patch(`/notes/${id}`, data),
  delete: (id) => apiClient.delete(`/notes/${id}`),
};

export default apiClient;
