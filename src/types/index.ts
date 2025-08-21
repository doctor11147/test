// 任务优先级枚举
export enum TaskPriority {
  IMPORTANT_URGENT = "important-urgent",
  IMPORTANT_NOT_URGENT = "important-not-urgent",
  NOT_IMPORTANT_URGENT = "not-important-urgent",
  NOT_IMPORTANT_NOT_URGENT = "not-important-not-urgent",
}

// 任务状态枚举
export enum TaskStatus {
  PENDING = "pending",
  IN_PROGRESS = "in-progress",
  COMPLETED = "completed",
  CANCELLED = "cancelled",
}

// 任务责任类型枚举
export enum TaskResponsibility {
  RESPONSIBLE = "负责",
  PARTICIPATE = "参与",
  CONCERN = "关注",
}

// 提醒方式枚举
export enum ReminderMethod {
  SYSTEM = "system",
  EMAIL = "email",
  SMS = "sms",
}

// 任务接口
export interface Task {
  id: number;
  title: string;
  description?: string;
  priority: TaskPriority;
  status: TaskStatus;
  responsibility: TaskResponsibility;
  assignee: string;
  members: string[];
  dueDate: string;
  progress: number;
  createdAt: string;
  updatedAt: string;
  subtasks?: SubTask[];
  files?: TaskFile[];
}

// 子任务接口
export interface SubTask {
  id: number;
  title: string;
  completed: boolean;
  assignees: string[];
  dueDate?: string;
  createdAt: string;
}

// 任务文件接口
export interface TaskFile {
  id: number;
  name: string;
  url: string;
  size: number;
  type: string;
  uploadedBy: string;
  uploadedAt: string;
}

// 操作记录接口
export interface ActivityLog {
  id: number;
  taskId: number;
  user: string;
  action: string;
  file?: string;
  time: string;
  details?: Record<string, unknown>;
}

// 提醒设置接口
export interface ReminderSettings {
  dailyReminderTime: string;
  daysBeforeDeadline: number;
  hoursBeforeDeadline: number;
  reminderMethods: {
    system: boolean;
    email: boolean;
    sms: boolean;
  };
}

// 任务提醒接口
export interface TaskReminder {
  id: number;
  taskId: number;
  taskName: string;
  currentReminderTime: string;
  reminderMethod: string;
}

// 统计信息接口
export interface OverallStatistics {
  totalTasks: number;
  overallProgress: number;
  completedTasks: number;
  overdueTasks: number;
}

// 任务分布统计接口
export interface TaskDistribution {
  importantUrgent: number;
  importantNotUrgent: number;
  notImportantUrgent: number;
  notImportantNotUrgent: number;
}

// 成员统计接口
export interface MemberStatistics {
  name: string;
  taskCount: number;
  completionRate: number;
}

// 逾期任务接口
export interface OverdueTask {
  id: number;
  taskName: string;
  responsiblePerson: string;
  deadline: string;
  overdueDays: string;
}

// 四象限任务接口
export interface QuadrantTasks {
  importantUrgent: Task[];
  importantNotUrgent: Task[];
  notImportantUrgent: Task[];
  notImportantNotUrgent: Task[];
}

// 用户接口
export interface User {
  id: number;
  username: string;
  email: string;
  name: string;
  avatar?: string;
  role: string;
  createdAt: string;
}

// 登录凭证接口
export interface LoginCredentials {
  username: string;
  password: string;
}

// 注册用户数据接口
export interface RegisterUserData {
  username: string;
  email: string;
  password: string;
  name: string;
}

// API响应接口
export interface ApiResponse<T = unknown> {
  success: boolean;
  data: T;
  message?: string;
  error?: string;
}

// 分页参数接口
export interface PaginationParams {
  page: number;
  pageSize: number;
  total?: number;
}

// 分页响应接口
export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    current: number;
    pageSize: number;
    total: number;
  };
}

// 筛选参数接口
export interface TaskFilterParams {
  status?: TaskStatus;
  priority?: TaskPriority;
  assignee?: string;
  dateRange?: [string, string];
  keyword?: string;
}

// 任务创建数据接口
export interface CreateTaskData {
  title: string;
  description?: string;
  priority: TaskPriority;
  responsibility: TaskResponsibility;
  assignee: string;
  members: string[];
  dueDate: string;
  subtasks?: Omit<SubTask, "id" | "createdAt">[];
}

// 任务更新数据接口
export interface UpdateTaskData {
  title?: string;
  description?: string;
  priority?: TaskPriority;
  status?: TaskStatus;
  responsibility?: TaskResponsibility;
  assignee?: string;
  members?: string[];
  dueDate?: string;
  progress?: number;
}

// 文件上传响应接口
export interface FileUploadResponse {
  id: number;
  name: string;
  url: string;
  size: number;
  type: string;
}
