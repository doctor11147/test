import dayjs from "dayjs";

// 日期格式化
export const formatDate = (
  date: string | Date,
  format = "YYYY-MM-DD"
): string => {
  return dayjs(date).format(format);
};

// 时间格式化
export const formatTime = (date: string | Date, format = "HH:mm"): string => {
  return dayjs(date).format(format);
};

// 日期时间格式化
export const formatDateTime = (
  date: string | Date,
  format = "YYYY-MM-DD HH:mm"
): string => {
  return dayjs(date).format(format);
};

// 相对时间格式化
export const formatRelativeTime = (date: string | Date): string => {
  const now = dayjs();
  const target = dayjs(date);
  const diff = now.diff(target, "day");

  if (diff === 0) {
    return "今天";
  } else if (diff === 1) {
    return "昨天";
  } else if (diff === -1) {
    return "明天";
  } else if (diff > 0) {
    return `${diff}天前`;
  } else {
    return `${Math.abs(diff)}天后`;
  }
};

// 计算逾期天数
export const calculateOverdueDays = (dueDate: string | Date): number => {
  const now = dayjs();
  const due = dayjs(dueDate);
  const diff = now.diff(due, "day");
  return diff > 0 ? diff : 0;
};

// 获取优先级颜色
export const getPriorityColor = (priority: string): string => {
  switch (priority) {
    case "重要紧急":
      return "red";
    case "重要不紧急":
      return "orange";
    case "不重要紧急":
      return "blue";
    case "不重要不紧急":
      return "green";
    default:
      return "default";
  }
};

// 获取状态颜色
export const getStatusColor = (status: string): string => {
  switch (status) {
    case "pending":
      return "orange";
    case "in-progress":
      return "blue";
    case "completed":
      return "green";
    case "cancelled":
      return "red";
    default:
      return "default";
  }
};

// 获取状态文本
export const getStatusText = (status: string): string => {
  switch (status) {
    case "pending":
      return "待处理";
    case "in-progress":
      return "进行中";
    case "completed":
      return "已完成";
    case "cancelled":
      return "已取消";
    default:
      return status;
  }
};

// 获取责任类型颜色
export const getResponsibilityColor = (responsibility: string): string => {
  switch (responsibility) {
    case "负责":
      return "red";
    case "参与":
      return "orange";
    case "关注":
      return "blue";
    default:
      return "default";
  }
};

// 文件大小格式化
export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return "0 B";

  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB", "TB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
};

// 防抖函数
export const debounce = <T extends (...args: unknown[]) => unknown>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: number;

  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = window.setTimeout(() => func(...args), wait);
  };
};

// 节流函数
export const throttle = <T extends (...args: unknown[]) => unknown>(
  func: T,
  limit: number
): ((...args: Parameters<T>) => void) => {
  let inThrottle: boolean;

  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
};

// 深拷贝
export const deepClone = <T>(obj: T): T => {
  if (obj === null || typeof obj !== "object") {
    return obj;
  }

  if (obj instanceof Date) {
    return new Date(obj.getTime()) as unknown as T;
  }

  if (obj instanceof Array) {
    return obj.map((item) => deepClone(item)) as unknown as T;
  }

  if (typeof obj === "object") {
    const clonedObj = {} as T;
    for (const key in obj) {
      if (Object.prototype.hasOwnProperty.call(obj, key)) {
        clonedObj[key] = deepClone(obj[key]);
      }
    }
    return clonedObj;
  }

  return obj;
};

// 生成唯一ID
export const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

// 验证邮箱格式
export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// 验证手机号格式
export const isValidPhone = (phone: string): boolean => {
  const phoneRegex = /^1[3-9]\d{9}$/;
  return phoneRegex.test(phone);
};

// 本地存储封装
export const storage = {
  set: (key: string, value: unknown): void => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error("Storage set error:", error);
    }
  },

  get: <T>(key: string, defaultValue?: T): T | null => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue || null;
    } catch (error) {
      console.error("Storage get error:", error);
      return defaultValue || null;
    }
  },

  remove: (key: string): void => {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.error("Storage remove error:", error);
    }
  },

  clear: (): void => {
    try {
      localStorage.clear();
    } catch (error) {
      console.error("Storage clear error:", error);
    }
  },
};

// 复制到剪贴板
export const copyToClipboard = async (text: string): Promise<boolean> => {
  try {
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(text);
      return true;
    } else {
      // 降级方案
      const textArea = document.createElement("textarea");
      textArea.value = text;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand("copy");
      document.body.removeChild(textArea);
      return true;
    }
  } catch (error) {
    console.error("Copy to clipboard error:", error);
    return false;
  }
};

// 下载文件
export const downloadFile = (url: string, filename?: string): void => {
  const link = document.createElement("a");
  link.href = url;
  link.download = filename || "";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

// 获取文件扩展名
export const getFileExtension = (filename: string): string => {
  return filename.slice(((filename.lastIndexOf(".") - 1) >>> 0) + 2);
};

// 检查文件类型
export const isImageFile = (filename: string): boolean => {
  const imageExtensions = ["jpg", "jpeg", "png", "gif", "bmp", "webp"];
  const ext = getFileExtension(filename).toLowerCase();
  return imageExtensions.includes(ext);
};

export const isDocumentFile = (filename: string): boolean => {
  const documentExtensions = [
    "pdf",
    "doc",
    "docx",
    "xls",
    "xlsx",
    "ppt",
    "pptx",
    "txt",
  ];
  const ext = getFileExtension(filename).toLowerCase();
  return documentExtensions.includes(ext);
};
