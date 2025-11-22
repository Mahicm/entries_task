import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000", 
});

// CREATE Task
export const createTask = (taskData) => API.post("/createtasks", taskData);

// GET Tasks 
export const getTasks = (params = {}) => API.get("/gettasks", { params });

// UPDATE task
export const updateTask = (id, data) => API.put(`/updatetasks/${id}`, data);

// DELETE task
export const deleteTask = (id) => API.delete(`/deletetasks/${id}`);
