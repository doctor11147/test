import axios from "axios";
import {
  TaskFilterParams,
  CreateTaskData,
  UpdateTaskData,
  ReminderSettings,
  TaskReminder,
  RegisterUserData,
} from "@/types";

// 创建axios实例
const api = axios.create({
  baseURL: process.env.VUE_APP_API_BASE_URL || "http://localhost:3000/api",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// 请求拦截器
api.interceptors.request.use(
  (config) => {
    // 可以在这里添加token等认证信息
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 响应拦截器
api.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    // 统一错误处理
    console.error("API Error:", error);
    return Promise.reject(error);
  }
);

// 任务相关API
export const taskAPI = {
  // 获取任务列表
  getTasks: (params?: TaskFilterParams) => api.get("/tasks", { params }),

  // 获取单个任务详情
  getTask: (id: string | number) => api.get(`/tasks/${id}`),

  // 创建任务
  createTask: (data: CreateTaskData) => api.post("/tasks", data),

  // 更新任务
  updateTask: (id: string | number, data: UpdateTaskData) =>
    api.put(`/tasks/${id}`, data),

  // 删除任务
  deleteTask: (id: string | number) => api.delete(`/tasks/${id}`),

  // 更新任务进度
  updateTaskProgress: (id: string | number, progress: number) =>
    api.patch(`/tasks/${id}/progress`, { progress }),

  // 获取四象限任务
  getQuadrantTasks: (date?: string) =>
    api.get("/tasks/quadrant", { params: { date } }),
};

// 提醒设置相关API
export const reminderAPI = {
  // 获取提醒设置
  getReminderSettings: () => api.get("/reminder-settings"),

  // 更新提醒设置
  updateReminderSettings: (data: ReminderSettings) =>
    api.put("/reminder-settings", data),

  // 获取任务提醒列表
  getTaskReminders: () => api.get("/task-reminders"),

  // 更新任务提醒
  updateTaskReminder: (taskId: string | number, data: TaskReminder) =>
    api.put(`/task-reminders/${taskId}`, data),
};

// 统计分析相关API
export const statisticsAPI = {
  // 获取总体统计
  getOverallStatistics: () => api.get("/statistics/overall"),

  // 获取任务分布统计
  getTaskDistribution: () => api.get("/statistics/distribution"),

  // 获取成员工作量统计
  getMemberStatistics: (taskId?: string | number) =>
    api.get("/statistics/members", { params: { taskId } }),

  // 获取逾期任务
  getOverdueTasks: () => api.get("/statistics/overdue"),
};

// 用户相关API
export const userAPI = {
  // 用户登录
  login: (credentials: { username: string; password: string }) =>
    api.post("/auth/login", credentials),

  // 用户注册
  register: (userData: RegisterUserData) =>
    api.post("/auth/register", userData),

  // 获取用户信息
  getUserInfo: () => api.get("/auth/user"),

  // 更新用户信息
  updateUserInfo: (data: Partial<RegisterUserData>) =>
    api.put("/auth/user", data),

  // 用户登出
  logout: () => api.post("/auth/logout"),
};

// 文件上传API
export const fileAPI = {
  // 上传文件
  uploadFile: (file: File, taskId?: string | number) => {
    const formData = new FormData();
    formData.append("file", file);
    if (taskId) {
      formData.append("taskId", taskId.toString());
    }
    return api.post("/files/upload", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  },

  // 获取任务文件列表
  getTaskFiles: (taskId: string | number) => api.get(`/files/task/${taskId}`),

  // 删除文件
  deleteFile: (fileId: string | number) => api.delete(`/files/${fileId}`),
};

export default api;
