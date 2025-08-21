<template>
  <div class="reminder-settings">
    <div class="settings-container">
      <!-- 左侧提醒时间设置 -->
      <div class="time-settings">
        <h2>提醒时间设置</h2>

        <!-- 每日提醒时间 -->
        <div class="setting-item">
          <label class="setting-label">每日提醒时间:</label>
          <a-time-picker
            v-model:value="dailyReminderTime"
            format="HH:mm"
            placeholder="选择时间"
            style="width: 120px"
          />
        </div>

        <!-- 截止前提醒 -->
        <div class="setting-item">
          <label class="setting-label">截止前提醒:</label>
          <div class="deadline-reminders">
            <div class="reminder-input">
              <a-input-number
                v-model:value="daysBeforeDeadline"
                :min="0"
                :max="30"
                style="width: 80px"
              />
              <span class="reminder-unit">天提醒</span>
            </div>
            <div class="reminder-input">
              <a-input-number
                v-model:value="hoursBeforeDeadline"
                :min="0"
                :max="24"
                style="width: 80px"
              />
              <span class="reminder-unit">小时提醒</span>
            </div>
          </div>
        </div>

        <!-- 提醒方式 -->
        <div class="setting-item">
          <label class="setting-label">提醒方式:</label>
          <div class="reminder-methods">
            <a-checkbox v-model:checked="reminderMethods.system">
              系统提醒
            </a-checkbox>
            <a-checkbox v-model:checked="reminderMethods.email">
              邮件提醒
            </a-checkbox>
            <a-checkbox v-model:checked="reminderMethods.sms">
              短信提醒
            </a-checkbox>
          </div>
        </div>

        <!-- 保存按钮 -->
        <div class="save-button">
          <a-button type="primary" @click="saveSettings"> 保存设置 </a-button>
        </div>
      </div>

      <!-- 右侧任务提醒列表 -->
      <div class="task-reminders">
        <h2>任务提醒列表</h2>

        <!-- 搜索栏 -->
        <div class="search-bar">
          <a-input
            v-model:value="searchKeyword"
            placeholder="搜索任务名称..."
            style="width: 300px"
          />
          <a-button
            type="primary"
            style="margin-left: 8px"
            @click="searchReminders"
          >
            搜索
          </a-button>
        </div>

        <!-- 提醒列表表格 -->
        <div class="reminder-table">
          <a-table
            :columns="columns"
            :data-source="filteredReminders"
            :pagination="false"
            size="small"
            :row-key="(record) => record.id"
          >
            <template #bodyCell="{ column, record }">
              <template v-if="column.key === 'taskName'">
                <a @click="viewTask(record)">{{ record.taskName }}</a>
              </template>
              <template v-else-if="column.key === 'reminderMethod'">
                <a @click="editReminderMethod(record)">{{
                  record.reminderMethod
                }}</a>
              </template>
              <template v-else-if="column.key === 'action'">
                <a @click="openEditReminder(record)">编辑</a>
              </template>
            </template>
          </a-table>
        </div>
      </div>
    </div>
  </div>
  <a-modal
    v-model:open="isEditReminderOpen"
    title="编辑提醒"
    ok-text="保存"
    cancel-text="取消"
    @ok="saveReminderEdit"
  >
    <a-form :model="editingReminder">
      <a-form-item label="任务名称">
        <a-input v-model:value="editingReminder.taskName" />
      </a-form-item>
      <a-form-item label="当前提醒时间">
        <a-input v-model:value="editingReminder.currentReminderTime" />
      </a-form-item>
      <a-form-item label="提醒方式">
        <a-select v-model:value="editingReminder.reminderMethod">
          <a-select-option value="系统提醒">系统提醒</a-select-option>
          <a-select-option value="邮件提醒">邮件提醒</a-select-option>
          <a-select-option value="短信提醒">短信提醒</a-select-option>
        </a-select>
      </a-form-item>
    </a-form>
  </a-modal>
</template>

<script setup lang="ts">
import { ref, computed } from "vue";
import dayjs from "dayjs";
import { useRouter } from "vue-router";
import { Modal, message } from "ant-design-vue";

// 提醒时间设置
const dailyReminderTime = ref(dayjs("08:00", "HH:mm"));
const daysBeforeDeadline = ref(1);
const hoursBeforeDeadline = ref(1);

const reminderMethods = ref({
  system: false,
  email: false,
  sms: false,
});

// 搜索关键词
const searchKeyword = ref("");
const router = useRouter();

// 表格列定义
const columns = [
  {
    title: "任务名称",
    dataIndex: "taskName",
    key: "taskName",
    width: "40%",
  },
  {
    title: "当前提醒时间",
    dataIndex: "currentReminderTime",
    key: "currentReminderTime",
    width: "30%",
  },
  {
    title: "提醒方式",
    dataIndex: "reminderMethod",
    key: "reminderMethod",
    width: "20%",
  },
  {
    title: "操作",
    key: "action",
    width: "10%",
  },
];

// 模拟提醒列表数据
const allReminders = ref([
  {
    id: 1,
    taskName: "撰写教研活动计划草案",
    currentReminderTime: "每日8:00、截止前1天",
    reminderMethod: "系统提醒",
  },
  {
    id: 2,
    taskName: '"课程安排表"汇总',
    currentReminderTime: "每日8:00、截止前1天",
    reminderMethod: "邮件提醒",
  },
]);

const filteredReminders = computed(() => {
  const key = searchKeyword.value.trim();
  if (!key) return allReminders.value;
  return allReminders.value.filter((r) => r.taskName.includes(key));
});

const saveSettings = () => {
  console.log("保存提醒设置:", {
    dailyReminderTime: dailyReminderTime.value.format("HH:mm"),
    daysBeforeDeadline: daysBeforeDeadline.value,
    hoursBeforeDeadline: hoursBeforeDeadline.value,
    reminderMethods: reminderMethods.value,
  });
  // 这里可以调用API保存设置
};

const searchReminders = () => {
  // 由于使用 computed 自动过滤，这里仅作为显式触发，无额外逻辑
};

interface ReminderRecord {
  id: number;
  taskName: string;
  currentReminderTime: string;
  reminderMethod: string;
}

const viewTask = () => {
  router.push("/task-detail/1");
};

const editReminderMethod = (record: ReminderRecord) => {
  Modal.confirm({
    title: "修改提醒方式",
    content: "暂以切换为系统提醒作为示例",
    onOk: () => {
      record.reminderMethod =
        record.reminderMethod === "系统提醒" ? "邮件提醒" : "系统提醒";
      message.success("提醒方式已切换");
    },
  });
};

const isEditReminderOpen = ref(false);
const editingReminder = ref<ReminderRecord | null>(null);
const openEditReminder = (record: ReminderRecord) => {
  editingReminder.value = { ...record };
  isEditReminderOpen.value = true;
};
const saveReminderEdit = () => {
  if (!editingReminder.value) return;
  const idx = allReminders.value.findIndex(
    (r) => r.id === editingReminder.value?.id
  );
  if (idx !== -1) {
    allReminders.value[idx] = { ...editingReminder.value };
    message.success("提醒已更新");
  }
  isEditReminderOpen.value = false;
};
</script>

<style scoped>
.reminder-settings {
  background: white;
  border-radius: 8px;
  padding: 20px;
  min-height: calc(100vh - 40px);
}

.settings-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
  height: calc(100vh - 80px);
}

.time-settings,
.task-reminders {
  background: #fafafa;
  border-radius: 6px;
  padding: 20px;
  display: flex;
  flex-direction: column;
}

.time-settings h2,
.task-reminders h2 {
  margin: 0 0 20px 0;
  font-size: 18px;
  font-weight: 600;
  color: #262626;
}

.setting-item {
  margin-bottom: 20px;
}

.setting-label {
  display: block;
  font-weight: 500;
  color: #262626;
  margin-bottom: 8px;
}

.deadline-reminders {
  display: flex;
  gap: 16px;
}

.reminder-input {
  display: flex;
  align-items: center;
  gap: 8px;
}

.reminder-unit {
  color: #595959;
  font-size: 14px;
}

.reminder-methods {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.save-button {
  margin-top: auto;
  padding-top: 20px;
}

.search-bar {
  margin-bottom: 16px;
  display: flex;
  align-items: center;
}

.reminder-table {
  flex: 1;
  overflow: hidden;
}

.reminder-table :deep(.ant-table) {
  background: white;
  border-radius: 6px;
}

.reminder-table :deep(.ant-table-thead > tr > th) {
  background: #f5f5f5;
  border-bottom: 1px solid #e8e8e8;
}

.reminder-table :deep(.ant-table-tbody > tr > td) {
  border-bottom: 1px solid #f0f0f0;
}

.reminder-table :deep(.ant-table-tbody > tr:hover > td) {
  background: #f5f5f5;
}
</style>
