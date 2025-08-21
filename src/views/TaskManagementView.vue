<template>
  <div class="task-management">
    <!-- 顶部控制栏 -->
    <div class="top-controls">
      <div class="date-selector">
        <a-date-picker
          v-model:value="selectedDate"
          format="YYYY年M月D日"
          :placeholder="'选择日期'"
          style="width: 200px"
        />
      </div>
      <div class="action-buttons">
        <a-button type="primary" @click="toggleMyTasks">
          <template #icon>
            <FilterOutlined />
          </template>
          {{ onlyMyTasks ? "查看全部" : "只看我的" }}
        </a-button>
        <a-button type="primary" style="margin-left: 8px" @click="toggleSort">
          <template #icon>
            <BarChartOutlined />
          </template>
          {{ sortByProgressDesc ? "按进度升序" : "按进度降序" }}
        </a-button>
      </div>
    </div>

    <!-- 四象限任务展示 -->
    <div class="quadrant-container">
      <!-- 重要紧急 -->
      <div class="quadrant important-urgent">
        <div class="quadrant-header">
          <h3>重要紧急</h3>
        </div>
        <div class="task-list">
          <div
            v-for="task in quadrantImportantUrgent"
            :key="task.id"
            class="task-card"
            @click="viewTaskDetail(task)"
          >
            <div class="task-header">
              <span class="task-title">{{ task.title }}</span>
              <a-dropdown>
                <a-button type="text" size="small" @click.stop>
                  <template #icon>
                    <MoreOutlined />
                  </template>
                </a-button>
                <template #overlay>
                  <a-menu>
                    <a-menu-item key="edit" @click="openEdit(task)"
                      >编辑</a-menu-item
                    >
                    <a-menu-item key="delete" @click="removeTask(task)"
                      >删除</a-menu-item
                    >
                  </a-menu>
                </template>
              </a-dropdown>
            </div>
            <div class="task-info">
              <a-tag :color="task.responsibility === '负责' ? 'red' : 'orange'">
                {{ task.responsibility }}
              </a-tag>
              <span class="due-date">{{ formatDue(task.dueDate) }}</span>
            </div>
            <div class="task-assignee">负责人: {{ task.assignee }}</div>
            <div class="task-progress">
              <a-progress
                :percent="task.progress"
                :show-info="false"
                size="small"
                stroke-color="#1890ff"
              />
              <span class="progress-text">{{ task.progress }}%</span>
            </div>
          </div>
        </div>
      </div>

      <!-- 重要不紧急 -->
      <div class="quadrant important-not-urgent">
        <div class="quadrant-header">
          <h3>重要不紧急</h3>
        </div>
        <div class="task-list">
          <div
            v-for="task in quadrantImportantNotUrgent"
            :key="task.id"
            class="task-card"
            @click="viewTaskDetail(task)"
          >
            <div class="task-header">
              <span class="task-title">{{ task.title }}</span>
              <a-dropdown>
                <a-button type="text" size="small" @click.stop>
                  <template #icon>
                    <MoreOutlined />
                  </template>
                </a-button>
                <template #overlay>
                  <a-menu>
                    <a-menu-item key="edit" @click="openEdit(task)"
                      >编辑</a-menu-item
                    >
                    <a-menu-item key="delete" @click="removeTask(task)"
                      >删除</a-menu-item
                    >
                  </a-menu>
                </template>
              </a-dropdown>
            </div>
            <div class="task-info">
              <a-tag :color="task.responsibility === '负责' ? 'red' : 'orange'">
                {{ task.responsibility }}
              </a-tag>
              <span class="due-date">{{ formatDue(task.dueDate) }}</span>
            </div>
            <div class="task-assignee">负责人: {{ task.assignee }}</div>
            <div class="task-progress">
              <a-progress
                :percent="task.progress"
                :show-info="false"
                size="small"
                stroke-color="#1890ff"
              />
              <span class="progress-text">{{ task.progress }}%</span>
            </div>
          </div>
        </div>
      </div>

      <!-- 不重要紧急 -->
      <div class="quadrant not-important-urgent">
        <div class="quadrant-header">
          <h3>不重要紧急</h3>
        </div>
        <div class="task-list">
          <div
            v-for="task in quadrantNotImportantUrgent"
            :key="task.id"
            class="task-card"
            @click="viewTaskDetail(task)"
          >
            <div class="task-header">
              <span class="task-title">{{ task.title }}</span>
              <a-dropdown>
                <a-button type="text" size="small" @click.stop>
                  <template #icon>
                    <MoreOutlined />
                  </template>
                </a-button>
                <template #overlay>
                  <a-menu>
                    <a-menu-item key="edit" @click="openEdit(task)"
                      >编辑</a-menu-item
                    >
                    <a-menu-item key="delete" @click="removeTask(task)"
                      >删除</a-menu-item
                    >
                  </a-menu>
                </template>
              </a-dropdown>
            </div>
            <div class="task-info">
              <a-tag :color="task.responsibility === '负责' ? 'red' : 'blue'">
                {{ task.responsibility }}
              </a-tag>
              <span class="due-date">{{ formatDue(task.dueDate) }}</span>
            </div>
            <div class="task-assignee">负责人: {{ task.assignee }}</div>
            <div class="task-progress">
              <a-progress
                :percent="task.progress"
                :show-info="false"
                size="small"
                stroke-color="#1890ff"
              />
              <span class="progress-text">{{ task.progress }}%</span>
            </div>
          </div>
        </div>
      </div>

      <!-- 不重要不紧急 -->
      <div class="quadrant not-important-not-urgent">
        <div class="quadrant-header">
          <h3>不重要不紧急</h3>
        </div>
        <div class="task-list">
          <div class="empty-state">
            <a-empty description="暂无任务" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from "vue";
import { useRouter } from "vue-router";
import dayjs from "dayjs";
import { useTaskStore } from "@/store/useTaskStore";
import { TaskPriority, type Task } from "@/types";
import {
  FilterOutlined,
  BarChartOutlined,
  MoreOutlined,
} from "@ant-design/icons-vue";

const router = useRouter();
const selectedDate = ref(dayjs("2025-05-09"));
const taskStore = useTaskStore();

const onlyMyTasks = ref(false);
const sortByProgressDesc = ref(true);

const allTasksSortedFiltered = computed(() => {
  let result = taskStore.tasks.slice();
  if (onlyMyTasks.value) {
    result = result.filter((t) => t.assignee === "谭满");
  }
  result.sort((a, b) =>
    sortByProgressDesc.value ? b.progress - a.progress : a.progress - b.progress
  );
  return result;
});

const quadrantImportantUrgent = computed(() =>
  allTasksSortedFiltered.value.filter(
    (t) => t.priority === TaskPriority.IMPORTANT_URGENT
  )
);
const quadrantImportantNotUrgent = computed(() =>
  allTasksSortedFiltered.value.filter(
    (t) => t.priority === TaskPriority.IMPORTANT_NOT_URGENT
  )
);
const quadrantNotImportantUrgent = computed(() =>
  allTasksSortedFiltered.value.filter(
    (t) => t.priority === TaskPriority.NOT_IMPORTANT_URGENT
  )
);

const toggleMyTasks = () => {
  onlyMyTasks.value = !onlyMyTasks.value;
};

const toggleSort = () => {
  sortByProgressDesc.value = !sortByProgressDesc.value;
};

const viewTaskDetail = (task: { id: number }) => {
  router.push(`/task-detail/${task.id}`);
};

const openEdit = (task: Task) => {
  router.push(`/task-detail/${task.id}`);
};

const removeTask = (task: Task) => {
  taskStore.deleteTask(task.id);
};

const formatDue = (due: string) => {
  if (!due) return "";
  const d = dayjs(due);
  return `${d.month() + 1}月${d.date()}日`;
};
</script>

<style scoped>
.task-management {
  background: white;
  border-radius: 8px;
  padding: 20px;
  min-height: calc(100vh - 40px);
}

.top-controls {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  padding: 16px;
  background: #fafafa;
  border-radius: 6px;
}

.quadrant-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-template-rows: 1fr 1fr;
  gap: 16px;
  height: calc(100vh - 200px);
}

.quadrant {
  border: 1px solid #e8e8e8;
  border-radius: 8px;
  padding: 16px;
  background: white;
  display: flex;
  flex-direction: column;
}

.quadrant-header h3 {
  margin: 0 0 16px 0;
  font-size: 16px;
  font-weight: 600;
}

.important-urgent .quadrant-header h3 {
  color: #ff4d4f;
}

.important-not-urgent .quadrant-header h3 {
  color: #fa8c16;
}

.not-important-urgent .quadrant-header h3 {
  color: #1890ff;
}

.not-important-not-urgent .quadrant-header h3 {
  color: #52c41a;
}

.task-list {
  flex: 1;
  overflow-y: auto;
}

.task-card {
  background: #fafafa;
  border: 1px solid #e8e8e8;
  border-radius: 6px;
  padding: 12px;
  margin-bottom: 12px;
  cursor: pointer;
  transition: all 0.3s;
}

.task-card:hover {
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  border-color: #1890ff;
}

.task-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 8px;
}

.task-title {
  font-weight: 500;
  color: #262626;
  flex: 1;
  margin-right: 8px;
}

.task-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.due-date {
  font-size: 12px;
  color: #8c8c8c;
}

.task-assignee {
  font-size: 12px;
  color: #595959;
  margin-bottom: 8px;
}

.task-progress {
  display: flex;
  align-items: center;
  gap: 8px;
}

.progress-text {
  font-size: 12px;
  color: #8c8c8c;
  min-width: 30px;
}

.empty-state {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
}
</style>
