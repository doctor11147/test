<template>
  <div class="task-detail">
    <div class="task-detail-container">
      <!-- 左侧任务详情 -->
      <div class="task-content">
        <!-- 顶部导航 -->
        <div class="top-navigation">
          <a-button type="link" @click="goBack">
            <template #icon>
              <LeftOutlined />
            </template>
            返回任务列表
          </a-button>
        </div>

        <!-- 任务标题和描述 -->
        <div class="task-header">
          <h1 class="task-title">{{ currentTask?.title }}</h1>
          <p class="task-description">{{ currentTask?.description }}</p>
        </div>

        <!-- 任务详细信息 -->
        <div class="task-info-section">
          <div class="info-item">
            <span class="info-label">总负责人:</span>
            <span class="info-value link">{{ currentTask?.assignee }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">成员:</span>
            <span class="info-value link">{{
              (currentTask?.members || []).join("、")
            }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">时间:</span>
            <span class="info-value">截止 {{ currentTask?.dueDate }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">提醒设置:</span>
            <span class="info-value">
              <CheckCircleOutlined style="color: #52c41a; margin-right: 4px" />
              默认提醒（示例）
            </span>
          </div>
          <div class="info-item">
            <span class="info-label">进度:</span>
            <div class="progress-container">
              <a-progress
                :percent="currentTask?.progress || 0"
                :show-info="false"
                stroke-color="#1890ff"
                style="flex: 1; margin-right: 8px"
              />
              <span class="progress-text"
                >{{ currentTask?.progress || 0 }}%</span
              >
            </div>
          </div>
          <div class="info-item">
            <span class="info-label">等级:</span>
            <a-tag :color="getPriorityColor()">{{ priorityText }}</a-tag>
          </div>
        </div>

        <!-- 子任务列表 -->
        <div class="subtasks-section">
          <h3>子任务</h3>
          <div class="subtask-list">
            <div
              v-for="subtask in currentTask?.subtasks || []"
              :key="subtask.id as number"
              class="subtask-item"
            >
              <a-checkbox
                :checked="subtask.completed"
                @change="toggleSubtask(subtask.id as number)"
              />
              <span
                class="subtask-title"
                :class="{ completed: subtask.completed }"
              >
                {{ subtask.title }}
              </span>
              <span class="subtask-assignees">{{
                (subtask.assignees || []).join("、")
              }}</span>
            </div>
          </div>
          <a-button
            type="dashed"
            block
            style="margin-top: 16px"
            @click="openSubtaskModal"
          >
            <template #icon>
              <PlusOutlined />
            </template>
            添加子任务
          </a-button>
        </div>
      </div>

      <!-- 右侧操作记录 -->
      <div class="activity-log">
        <div class="log-header">
          <h3>操作记录</h3>
          <a-tabs v-model:activeKey="activeTab" size="small">
            <a-tab-pane key="operations" tab="操作记录" />
            <a-tab-pane key="files" tab="文件" />
          </a-tabs>
        </div>
        <div class="log-content">
          <div v-for="log in activityLogs" :key="log.id" class="log-item">
            <div class="log-time">{{ log.time }}</div>
            <div class="log-content-text">
              <span class="log-user">{{ log.user }}</span>
              <span class="log-action">{{ log.action }}</span>
              <span v-if="log.file" class="log-file link">{{ log.file }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <a-modal
    v-model:open="isSubtaskModalOpen"
    title="添加子任务"
    ok-text="添加"
    cancel-text="取消"
    @ok="addSubtask"
  >
    <a-input v-model:value="newSubtaskTitle" placeholder="子任务标题" />
  </a-modal>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from "vue";
import { useRouter, useRoute } from "vue-router";
import {
  LeftOutlined,
  CheckCircleOutlined,
  PlusOutlined,
} from "@ant-design/icons-vue";
import { useTaskStore } from "@/store/useTaskStore";

const router = useRouter();
const route = useRoute();
const activeTab = ref("operations");
const taskStore = useTaskStore();

const currentTask = computed(() => {
  const id = Number(route.params.id);
  return taskStore.getTaskById(id);
});

// 模拟操作记录
const activityLogs = ref([
  {
    id: 1,
    time: "5月11日 15:00",
    user: "王五",
    action: '完成了子任务"整理往年数据"',
    file: null,
  },
  {
    id: 2,
    time: "5月11日 08:00",
    user: "李四",
    action: "修改任务进度为50%",
    file: null,
  },
  {
    id: 3,
    time: "5月10日 09:00",
    user: "张三",
    action: "上传文件",
    file: "往年教研安排.docx",
  },
  {
    id: 4,
    time: "5月09日 08:05",
    user: "谭满",
    action: '添加了子任务"整理往年教研…"',
    file: null,
  },
  {
    id: 5,
    time: "5月09日 08:03",
    user: "谭满",
    action: '添加了子任务"完成草案第一…"',
    file: null,
  },
  {
    id: 6,
    time: "5月09日 08:00",
    user: "谭满",
    action: "创建了此任务",
    file: null,
  },
]);

const priorityText = computed(() => {
  const p = currentTask.value?.priority;
  if (p === "important-urgent") return "重要紧急";
  if (p === "important-not-urgent") return "重要不紧急";
  if (p === "not-important-urgent") return "不重要紧急";
  if (p === "not-important-not-urgent") return "不重要不紧急";
  return "";
});

const getPriorityColor = () => {
  const t = priorityText.value;
  return t === "重要紧急"
    ? "red"
    : t === "重要不紧急"
    ? "orange"
    : t === "不重要紧急"
    ? "blue"
    : t === "不重要不紧急"
    ? "green"
    : "default";
};

const toggleSubtask = (subtaskId: number) => {
  const id = Number(route.params.id);
  taskStore.toggleSubtask(id, subtaskId);
};

const goBack = () => {
  router.push("/task-management");
};

onMounted(() => {
  const taskId = Number(route.params.id);
  if (!taskStore.getTaskById(taskId)) {
    // 如果任务不存在，返回列表
    router.push("/task-management");
  }
});

// 添加子任务弹窗
const isSubtaskModalOpen = ref(false);
const newSubtaskTitle = ref("");
const openSubtaskModal = () => {
  newSubtaskTitle.value = "";
  isSubtaskModalOpen.value = true;
};
const addSubtask = () => {
  const id = Number(route.params.id);
  if (newSubtaskTitle.value.trim()) {
    taskStore.addSubtask(id, newSubtaskTitle.value.trim());
  }
  isSubtaskModalOpen.value = false;
};
</script>

<style scoped>
.task-detail {
  background: white;
  border-radius: 8px;
  padding: 20px;
  min-height: calc(100vh - 40px);
}

.task-detail-container {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 24px;
  height: calc(100vh - 80px);
}

.task-content {
  display: flex;
  flex-direction: column;
}

.top-navigation {
  margin-bottom: 16px;
}

.task-header {
  margin-bottom: 24px;
}

.task-title {
  font-size: 24px;
  font-weight: 600;
  color: #262626;
  margin: 0 0 12px 0;
}

.task-description {
  color: #595959;
  line-height: 1.6;
  margin: 0;
}

.task-info-section {
  background: #fafafa;
  border-radius: 6px;
  padding: 16px;
  margin-bottom: 24px;
}

.info-item {
  display: flex;
  align-items: center;
  margin-bottom: 12px;
}

.info-item:last-child {
  margin-bottom: 0;
}

.info-label {
  font-weight: 500;
  color: #262626;
  min-width: 80px;
  margin-right: 12px;
}

.info-value {
  color: #595959;
}

.info-value.link {
  color: #1890ff;
  cursor: pointer;
}

.progress-container {
  display: flex;
  align-items: center;
  flex: 1;
}

.progress-text {
  font-size: 14px;
  color: #8c8c8c;
  min-width: 40px;
}

.subtasks-section h3 {
  margin: 0 0 16px 0;
  font-size: 16px;
  font-weight: 600;
}

.subtask-list {
  margin-bottom: 16px;
}

.subtask-item {
  display: flex;
  align-items: center;
  padding: 8px 0;
  border-bottom: 1px solid #f0f0f0;
}

.subtask-item:last-child {
  border-bottom: none;
}

.subtask-title {
  flex: 1;
  margin-left: 8px;
  color: #262626;
}

.subtask-title.completed {
  text-decoration: line-through;
  color: #8c8c8c;
}

.subtask-assignees {
  font-size: 12px;
  color: #8c8c8c;
  margin-left: 8px;
}

.activity-log {
  background: #fafafa;
  border-radius: 6px;
  padding: 16px;
  display: flex;
  flex-direction: column;
}

.log-header {
  margin-bottom: 16px;
}

.log-header h3 {
  margin: 0 0 12px 0;
  font-size: 16px;
  font-weight: 600;
}

.log-content {
  flex: 1;
  overflow-y: auto;
}

.log-item {
  padding: 8px 0;
  border-bottom: 1px solid #e8e8e8;
}

.log-item:last-child {
  border-bottom: none;
}

.log-time {
  font-size: 12px;
  color: #8c8c8c;
  margin-bottom: 4px;
}

.log-content-text {
  color: #262626;
  line-height: 1.4;
}

.log-user {
  font-weight: 500;
  color: #1890ff;
}

.log-action {
  margin-left: 4px;
}

.log-file {
  color: #1890ff;
  cursor: pointer;
  margin-left: 4px;
}

.link {
  color: #1890ff;
  cursor: pointer;
}

.link:hover {
  text-decoration: underline;
}
</style>
