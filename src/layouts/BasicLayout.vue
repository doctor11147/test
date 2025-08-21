<template>
  <div id="basicLayout">
    <a-layout style="min-height: 100vh">
      <!-- 左侧导航栏 -->
      <a-layout-sider
        v-model:collapsed="collapsed"
        :trigger="null"
        collapsible
        class="sidebar"
        width="250"
      >
        <!-- 用户信息 -->
        <div class="user-info">
          <div class="avatar">
            <a-avatar :size="40">
              <template #icon>
                <UserOutlined />
              </template>
            </a-avatar>
          </div>
          <div class="username">谭满</div>
        </div>

        <!-- 导航菜单 -->
        <a-menu
          v-model:selectedKeys="selectedKeys"
          mode="inline"
          theme="dark"
          class="sidebar-menu"
        >
          <a-menu-item key="task-list" @click="navigateTo('/task-list')">
            <template #icon>
              <CalendarOutlined />
            </template>
            <span>任务列表</span>
          </a-menu-item>
          <a-menu-item
            key="task-management"
            @click="navigateTo('/task-management')"
          >
            <template #icon>
              <UnorderedListOutlined />
            </template>
            <span>任务管理</span>
          </a-menu-item>
          <a-menu-item
            key="reminder-settings"
            @click="navigateTo('/reminder-settings')"
          >
            <template #icon>
              <BellOutlined />
            </template>
            <span>提醒设置</span>
          </a-menu-item>
          <a-menu-item key="statistics" @click="navigateTo('/statistics')">
            <template #icon>
              <LineChartOutlined />
            </template>
            <span>统计分析</span>
          </a-menu-item>
        </a-menu>
      </a-layout-sider>

      <!-- 主内容区域 -->
      <a-layout>
        <a-layout-content class="main-content">
          <router-view />
        </a-layout-content>
      </a-layout>
    </a-layout>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from "vue";
import { useRouter, useRoute } from "vue-router";
import {
  CalendarOutlined,
  UnorderedListOutlined,
  BellOutlined,
  LineChartOutlined,
  UserOutlined,
} from "@ant-design/icons-vue";

const router = useRouter();
const route = useRoute();

const collapsed = ref(false);
const selectedKeys = ref<string[]>(["task-management"]);

// 根据当前路由设置选中的菜单项
watch(
  () => route.path,
  (newPath) => {
    if (newPath.includes("task-list")) {
      selectedKeys.value = ["task-list"];
    } else if (newPath.includes("task-management")) {
      selectedKeys.value = ["task-management"];
    } else if (newPath.includes("reminder-settings")) {
      selectedKeys.value = ["reminder-settings"];
    } else if (newPath.includes("statistics")) {
      selectedKeys.value = ["statistics"];
    }
  },
  { immediate: true }
);

const navigateTo = (path: string) => {
  router.push(path);
};
</script>

<style scoped>
.sidebar {
  background: #1890ff;
}

.user-info {
  padding: 20px;
  text-align: center;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  margin-bottom: 16px;
}

.avatar {
  margin-bottom: 8px;
}

.username {
  color: white;
  font-size: 16px;
  font-weight: 500;
}

.sidebar-menu {
  background: transparent;
  border: none;
}

.sidebar-menu :deep(.ant-menu-item) {
  margin: 4px 16px;
  border-radius: 6px;
  height: 48px;
  line-height: 48px;
}

.sidebar-menu :deep(.ant-menu-item-selected) {
  background-color: rgba(255, 255, 255, 0.2);
}

.sidebar-menu :deep(.ant-menu-item:hover) {
  background-color: rgba(255, 255, 255, 0.1);
}

.main-content {
  background: #f5f5f5;
  padding: 20px;
}
</style>
