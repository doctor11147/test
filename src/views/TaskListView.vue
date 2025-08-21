<template>
  <div class="task-list">
    <div class="task-list-header">
      <h2>任务列表</h2>
      <div class="header-actions">
        <a-button type="primary" @click="openCreateModal">
          <template #icon>
            <PlusOutlined />
          </template>
          新建任务
        </a-button>
      </div>
    </div>

    <div class="task-list-content">
      <div class="filter-section">
        <a-row :gutter="16">
          <a-col :span="6">
            <a-select
              v-model:value="statusFilter"
              placeholder="状态筛选"
              style="width: 100%"
            >
              <a-select-option value="">全部状态</a-select-option>
              <a-select-option value="pending">待处理</a-select-option>
              <a-select-option value="in-progress">进行中</a-select-option>
              <a-select-option value="completed">已完成</a-select-option>
            </a-select>
          </a-col>
          <a-col :span="6">
            <a-select
              v-model:value="priorityFilter"
              placeholder="优先级筛选"
              style="width: 100%"
            >
              <a-select-option value="">全部优先级</a-select-option>
              <a-select-option value="important-urgent"
                >重要紧急</a-select-option
              >
              <a-select-option value="important-not-urgent"
                >重要不紧急</a-select-option
              >
              <a-select-option value="not-important-urgent"
                >不重要紧急</a-select-option
              >
              <a-select-option value="not-important-not-urgent"
                >不重要不紧急</a-select-option
              >
            </a-select>
          </a-col>
          <a-col :span="6">
            <a-select
              v-model:value="assigneeFilter"
              placeholder="负责人筛选"
              style="width: 100%"
            >
              <a-select-option value="">全部负责人</a-select-option>
              <a-select-option value="谭满">谭满</a-select-option>
              <a-select-option value="张三">张三</a-select-option>
              <a-select-option value="李四">李四</a-select-option>
            </a-select>
          </a-col>
          <a-col :span="6">
            <a-button type="primary" @click="applyFilters"> 筛选 </a-button>
            <a-button style="margin-left: 8px" @click="resetFilters">
              重置
            </a-button>
          </a-col>
        </a-row>
      </div>

      <div class="task-table">
        <a-table
          :columns="columns"
          :data-source="filteredTasks"
          :pagination="pagination"
          :row-key="(record) => record.id"
          @change="handleTableChange"
        >
          <template #bodyCell="{ column, record }">
            <template v-if="column.key === 'title'">
              <a @click="viewTaskDetail(record)">{{ record.title }}</a>
            </template>
            <template v-else-if="column.key === 'priority'">
              <a-tag :color="getPriorityColor(record.priority)">
                {{ getPriorityText(record.priority) }}
              </a-tag>
            </template>
            <template v-else-if="column.key === 'status'">
              <a-tag :color="getStatusColor(record.status)">
                {{ getStatusText(record.status) }}
              </a-tag>
            </template>
            <template v-else-if="column.key === 'progress'">
              <a-progress
                :percent="record.progress"
                :show-info="false"
                size="small"
                stroke-color="#1890ff"
              />
              <span style="margin-left: 8px; font-size: 12px"
                >{{ record.progress }}%</span
              >
            </template>
            <template v-else-if="column.key === 'action'">
              <a-space>
                <a @click="openEditModal(record)">编辑</a>
                <a-divider type="vertical" />
                <a @click="confirmDelete(record)">删除</a>
              </a-space>
            </template>
          </template>
        </a-table>
      </div>

      <a-modal
        v-model:open="isModalOpen"
        :title="isEditMode ? '编辑任务' : '新建任务'"
        ok-text="保存"
        cancel-text="取消"
        @ok="handleSave"
      >
        <a-form
          :model="formState"
          :label-col="{ span: 5 }"
          :wrapper-col="{ span: 19 }"
        >
          <a-form-item label="任务名称">
            <a-input
              v-model:value="formState.title"
              placeholder="请输入任务名称"
            />
          </a-form-item>
          <a-form-item label="优先级">
            <a-select
              v-model:value="formState.priority"
              placeholder="选择优先级"
            >
              <a-select-option :value="TaskPriority.IMPORTANT_URGENT"
                >重要紧急</a-select-option
              >
              <a-select-option :value="TaskPriority.IMPORTANT_NOT_URGENT"
                >重要不紧急</a-select-option
              >
              <a-select-option :value="TaskPriority.NOT_IMPORTANT_URGENT"
                >不重要紧急</a-select-option
              >
              <a-select-option :value="TaskPriority.NOT_IMPORTANT_NOT_URGENT"
                >不重要不紧急</a-select-option
              >
            </a-select>
          </a-form-item>
          <a-form-item label="状态">
            <a-select v-model:value="formState.status" placeholder="选择状态">
              <a-select-option :value="TaskStatus.PENDING"
                >待处理</a-select-option
              >
              <a-select-option :value="TaskStatus.IN_PROGRESS"
                >进行中</a-select-option
              >
              <a-select-option :value="TaskStatus.COMPLETED"
                >已完成</a-select-option
              >
            </a-select>
          </a-form-item>
          <a-form-item label="负责人">
            <a-input v-model:value="formState.assignee" placeholder="负责人" />
          </a-form-item>
          <a-form-item label="截止时间">
            <a-date-picker
              v-model:value="formState.dueDateDayjs"
              style="width: 100%"
            />
          </a-form-item>
        </a-form>
      </a-modal>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from "vue";
import { useRouter } from "vue-router";
import dayjs, { Dayjs } from "dayjs";
import { Modal, message } from "ant-design-vue";
import { useTaskStore } from "@/store/useTaskStore";
import {
  TaskPriority,
  TaskStatus,
  TaskResponsibility,
  type Task,
} from "@/types";
import { PlusOutlined } from "@ant-design/icons-vue";

const router = useRouter();
const taskStore = useTaskStore();

// 筛选条件
const statusFilter = ref("");
const priorityFilter = ref("");
const assigneeFilter = ref("");

// 分页配置
const pagination = ref({
  current: 1,
  pageSize: 10,
  total: 0,
  showSizeChanger: true,
  showQuickJumper: true,
  showTotal: (total: number, range: [number, number]) =>
    `第 ${range[0]}-${range[1]} 条/共 ${total} 条`,
});

// 表格列定义
const columns = [
  {
    title: "任务名称",
    dataIndex: "title",
    key: "title",
    width: "25%",
  },
  {
    title: "优先级",
    dataIndex: "priority",
    key: "priority",
    width: "12%",
  },
  {
    title: "状态",
    dataIndex: "status",
    key: "status",
    width: "10%",
  },
  {
    title: "负责人",
    dataIndex: "assignee",
    key: "assignee",
    width: "10%",
  },
  {
    title: "截止时间",
    dataIndex: "dueDate",
    key: "dueDate",
    width: "12%",
  },
  {
    title: "进度",
    dataIndex: "progress",
    key: "progress",
    width: "15%",
  },
  {
    title: "操作",
    key: "action",
    width: "16%",
  },
];

// 数据源使用 Pinia
const tasks = computed(() => taskStore.tasks);

// 筛选后的任务列表
const filteredTasks = computed(() => {
  let result = tasks.value;

  if (statusFilter.value) {
    result = result.filter((task) => task.status === statusFilter.value);
  }

  if (priorityFilter.value) {
    result = result.filter((task) => task.priority === priorityFilter.value);
  }

  if (assigneeFilter.value) {
    result = result.filter((task) => task.assignee === assigneeFilter.value);
  }

  return result;
});

const getPriorityColor = (priority: TaskPriority) => {
  switch (priority) {
    case TaskPriority.IMPORTANT_URGENT:
      return "red";
    case TaskPriority.IMPORTANT_NOT_URGENT:
      return "orange";
    case TaskPriority.NOT_IMPORTANT_URGENT:
      return "blue";
    case TaskPriority.NOT_IMPORTANT_NOT_URGENT:
      return "green";
    default:
      return "default";
  }
};

const getStatusColor = (status: TaskStatus | string) => {
  switch (status) {
    case TaskStatus.PENDING:
      return "orange";
    case TaskStatus.IN_PROGRESS:
      return "blue";
    case TaskStatus.COMPLETED:
      return "green";
    default:
      return "default";
  }
};

const getStatusText = (status: TaskStatus | string) => {
  switch (status) {
    case TaskStatus.PENDING:
      return "待处理";
    case TaskStatus.IN_PROGRESS:
      return "进行中";
    case TaskStatus.COMPLETED:
      return "已完成";
    default:
      return status;
  }
};

const getPriorityText = (priority: TaskPriority) => {
  switch (priority) {
    case TaskPriority.IMPORTANT_URGENT:
      return "重要紧急";
    case TaskPriority.IMPORTANT_NOT_URGENT:
      return "重要不紧急";
    case TaskPriority.NOT_IMPORTANT_URGENT:
      return "不重要紧急";
    case TaskPriority.NOT_IMPORTANT_NOT_URGENT:
      return "不重要不紧急";
    default:
      return String(priority);
  }
};

const applyFilters = () => {
  pagination.value.current = 1;
  // 这里可以调用API获取筛选后的数据
};

const resetFilters = () => {
  statusFilter.value = "";
  priorityFilter.value = "";
  assigneeFilter.value = "";
  pagination.value.current = 1;
};

const handleTableChange = (pag: { current: number; pageSize: number }) => {
  pagination.value.current = pag.current;
  pagination.value.pageSize = pag.pageSize;
  // 这里可以调用API获取分页数据
};

const viewTaskDetail = (task: { id: number }) => {
  router.push(`/task-detail/${task.id}`);
};

// 创建/编辑对话框
const isModalOpen = ref(false);
const isEditMode = ref(false);
const editingTaskId = ref<number | null>(null);
const formState = ref<{
  title: string;
  priority: TaskPriority | "";
  status: TaskStatus | "";
  assignee: string;
  dueDateDayjs: Dayjs | null;
}>({
  title: "",
  priority: "" as TaskPriority | "",
  status: "" as TaskStatus | "",
  assignee: "",
  dueDateDayjs: null,
});

const openCreateModal = () => {
  isEditMode.value = false;
  editingTaskId.value = null;
  formState.value = {
    title: "",
    priority: "" as TaskPriority | "",
    status: "" as TaskStatus | "",
    assignee: "",
    dueDateDayjs: null,
  };
  isModalOpen.value = true;
};

const openEditModal = (task: Task) => {
  isEditMode.value = true;
  editingTaskId.value = task.id;
  formState.value = {
    title: task.title,
    priority: task.priority,
    status: task.status,
    assignee: task.assignee,
    dueDateDayjs: task.dueDate ? dayjs(task.dueDate) : null,
  };
  isModalOpen.value = true;
};

const handleSave = () => {
  const dataValid =
    formState.value.title &&
    formState.value.priority &&
    formState.value.status &&
    formState.value.assignee;
  if (!dataValid) {
    message.warning("请完整填写表单");
    return;
  }
  const dueDate = formState.value.dueDateDayjs
    ? formState.value.dueDateDayjs.format("YYYY-MM-DD")
    : "";
  if (isEditMode.value && editingTaskId.value) {
    taskStore.updateTask(editingTaskId.value, {
      title: formState.value.title,
      priority: formState.value.priority as TaskPriority,
      status: formState.value.status as TaskStatus,
      assignee: formState.value.assignee,
      dueDate,
    });
    message.success("任务已更新");
  } else {
    taskStore.addTask({
      title: formState.value.title,
      description: "",
      priority: formState.value.priority as TaskPriority,
      status: formState.value.status as TaskStatus,
      responsibility: TaskResponsibility.RESPONSIBLE,
      assignee: formState.value.assignee,
      members: [formState.value.assignee],
      dueDate,
    });
    message.success("任务已创建");
  }
  isModalOpen.value = false;
};

const confirmDelete = (task: Task) => {
  Modal.confirm({
    title: "确定删除此任务吗？",
    content: `任务：${task.title}`,
    okText: "删除",
    okType: "danger",
    cancelText: "取消",
    onOk: () => taskStore.deleteTask(task.id),
  });
};
</script>

<style scoped>
.task-list {
  background: white;
  border-radius: 8px;
  padding: 20px;
  min-height: calc(100vh - 40px);
}

.task-list-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

.task-list-header h2 {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  color: #262626;
}

.filter-section {
  background: #fafafa;
  border-radius: 6px;
  padding: 16px;
  margin-bottom: 20px;
}

.task-table {
  background: white;
  border-radius: 6px;
}

.task-table :deep(.ant-table) {
  border-radius: 6px;
}

.task-table :deep(.ant-table-thead > tr > th) {
  background: #f5f5f5;
  border-bottom: 1px solid #e8e8e8;
}

.task-table :deep(.ant-table-tbody > tr > td) {
  border-bottom: 1px solid #f0f0f0;
}

.task-table :deep(.ant-table-tbody > tr:hover > td) {
  background: #f5f5f5;
}
</style>
