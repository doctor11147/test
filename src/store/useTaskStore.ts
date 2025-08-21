import { defineStore } from "pinia";
import { ref, computed } from "vue";
import type { Task, SubTask } from "@/types";
import { TaskPriority, TaskStatus, TaskResponsibility } from "@/types";

let nextTaskId = 1000;
let nextSubtaskId = 5000;

export const useTaskStore = defineStore("taskStore", () => {
  const tasks = ref<Task[]>([
    {
      id: 1,
      title: "定制某某计划",
      description: "为本周教研活动制定详细计划",
      priority: TaskPriority.IMPORTANT_URGENT,
      status: TaskStatus.IN_PROGRESS,
      responsibility: TaskResponsibility.RESPONSIBLE,
      assignee: "谭满",
      members: ["谭满"],
      dueDate: "2025-05-11",
      progress: 50,
      createdAt: "2025-05-08T08:00:00Z",
      updatedAt: "2025-05-09T08:00:00Z",
      subtasks: [
        {
          id: 101,
          title: "准备资料",
          completed: true,
          assignees: ["谭满"],
          createdAt: "2025-05-08T08:00:00Z",
        },
        {
          id: 102,
          title: "与成员沟通方案",
          completed: false,
          assignees: ["谭满"],
          createdAt: "2025-05-08T08:00:00Z",
        },
      ],
    },
    {
      id: 2,
      title: '安排"课程安排表"汇总',
      description: "收集与汇总各科课程安排表",
      priority: TaskPriority.IMPORTANT_URGENT,
      status: TaskStatus.IN_PROGRESS,
      responsibility: TaskResponsibility.RESPONSIBLE,
      assignee: "谭满",
      members: ["谭满"],
      dueDate: "2025-05-09",
      progress: 75,
      createdAt: "2025-05-07T08:00:00Z",
      updatedAt: "2025-05-09T08:00:00Z",
      subtasks: [],
    },
    {
      id: 3,
      title: '撰写"教研活动计划"草案',
      description: "根据学校教研安排撰写草案，提交至教务办公室",
      priority: TaskPriority.IMPORTANT_NOT_URGENT,
      status: TaskStatus.PENDING,
      responsibility: TaskResponsibility.PARTICIPATE,
      assignee: "张三",
      members: ["张三", "李四", "王五"],
      dueDate: "2025-05-09",
      progress: 50,
      createdAt: "2025-05-07T08:00:00Z",
      updatedAt: "2025-05-09T08:00:00Z",
      subtasks: [
        {
          id: 201,
          title: "整理往年教研活动数据",
          completed: true,
          assignees: ["张三", "李四"],
          createdAt: "2025-05-08T08:00:00Z",
        },
        {
          id: 202,
          title: "完成草案第一稿撰写",
          completed: false,
          assignees: ["王五"],
          createdAt: "2025-05-08T08:00:00Z",
        },
      ],
    },
    {
      id: 4,
      title: "某某问卷调查",
      description: "组织并统计问卷调查结果",
      priority: TaskPriority.NOT_IMPORTANT_URGENT,
      status: TaskStatus.IN_PROGRESS,
      responsibility: TaskResponsibility.CONCERN,
      assignee: "李四",
      members: ["李四"],
      dueDate: "2025-05-11",
      progress: 50,
      createdAt: "2025-05-07T08:00:00Z",
      updatedAt: "2025-05-09T08:00:00Z",
      subtasks: [],
    },
  ]);

  const getTaskById = (id: number) => tasks.value.find((t) => t.id === id);

  const addTask = (
    data: Omit<Task, "id" | "createdAt" | "updatedAt" | "progress"> & {
      progress?: number;
    }
  ) => {
    const now = new Date().toISOString();
    const task: Task = {
      ...data,
      id: ++nextTaskId,
      progress: data.progress ?? 0,
      createdAt: now,
      updatedAt: now,
    };
    tasks.value.unshift(task);
    return task;
  };

  const updateTask = (id: number, updates: Partial<Task>) => {
    const task = getTaskById(id);
    if (!task) return;
    Object.assign(task, updates);
    task.updatedAt = new Date().toISOString();
  };

  const deleteTask = (id: number) => {
    tasks.value = tasks.value.filter((t) => t.id !== id);
  };

  const addSubtask = (
    taskId: number,
    title: string,
    assignees: string[] = []
  ) => {
    const task = getTaskById(taskId);
    if (!task) return;
    const subtask: SubTask = {
      id: ++nextSubtaskId,
      title,
      completed: false,
      assignees,
      createdAt: new Date().toISOString(),
    };
    if (!task.subtasks) task.subtasks = [];
    task.subtasks.push(subtask);
    recalcProgress(taskId);
  };

  const toggleSubtask = (taskId: number, subtaskId: number) => {
    const task = getTaskById(taskId);
    if (!task || !task.subtasks) return;
    const sub = task.subtasks.find((s) => s.id === subtaskId);
    if (!sub) return;
    sub.completed = !sub.completed;
    recalcProgress(taskId);
  };

  const recalcProgress = (taskId: number) => {
    const task = getTaskById(taskId);
    if (!task || !task.subtasks || task.subtasks.length === 0) return;
    const completed = task.subtasks.filter((s) => s.completed).length;
    task.progress = Math.round((completed / task.subtasks.length) * 100);
    task.updatedAt = new Date().toISOString();
  };

  const importantUrgentTasks = computed(() =>
    tasks.value.filter((t) => t.priority === TaskPriority.IMPORTANT_URGENT)
  );
  const importantNotUrgentTasks = computed(() =>
    tasks.value.filter((t) => t.priority === TaskPriority.IMPORTANT_NOT_URGENT)
  );
  const notImportantUrgentTasks = computed(() =>
    tasks.value.filter((t) => t.priority === TaskPriority.NOT_IMPORTANT_URGENT)
  );
  const notImportantNotUrgentTasks = computed(() =>
    tasks.value.filter(
      (t) => t.priority === TaskPriority.NOT_IMPORTANT_NOT_URGENT
    )
  );

  return {
    tasks,
    getTaskById,
    addTask,
    updateTask,
    deleteTask,
    addSubtask,
    toggleSubtask,
    importantUrgentTasks,
    importantNotUrgentTasks,
    notImportantUrgentTasks,
    notImportantNotUrgentTasks,
  };
});
