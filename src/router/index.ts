import { createRouter, createWebHistory, RouteRecordRaw } from "vue-router";
import TaskManagementView from "../views/TaskManagementView.vue";
import TaskListView from "../views/TaskListView.vue";
import TaskDetailView from "../views/TaskDetailView.vue";
import ReminderSettingsView from "../views/ReminderSettingsView.vue";
import StatisticsView from "../views/StatisticsView.vue";

const routes: Array<RouteRecordRaw> = [
  {
    path: "/",
    redirect: "/task-management",
  },
  {
    path: "/task-management",
    name: "taskManagement",
    component: TaskManagementView,
  },
  {
    path: "/task-list",
    name: "taskList",
    component: TaskListView,
  },
  {
    path: "/task-detail/:id",
    name: "taskDetail",
    component: TaskDetailView,
  },
  {
    path: "/reminder-settings",
    name: "reminderSettings",
    component: ReminderSettingsView,
  },
  {
    path: "/statistics",
    name: "statistics",
    component: StatisticsView,
  },
  {
    path: "/user/login",
    name: "userLogin",
    component: TaskManagementView,
  },
  {
    path: "/user/register",
    name: "userRegister",
    component: TaskManagementView,
  },
  {
    path: "/admin/userMange",
    name: "adminUserMange",
    component: TaskManagementView,
  },
];

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes,
});

export default router;
