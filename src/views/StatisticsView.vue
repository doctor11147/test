<template>
  <div class="statistics">
    <!-- 总任务完成进度 -->
    <div class="overall-progress-section">
      <h2>总任务完成进度</h2>
      <div class="progress-container">
        <a-progress
          :percent="overallProgress"
          :show-info="false"
          stroke-color="#1890ff"
          :stroke-width="20"
        />
        <div class="progress-info">
          <div class="info-item">
            <span class="label">当前任务总数:</span>
            <span class="value">{{ totalTasks }}</span>
          </div>
          <div class="info-item">
            <span class="label">当前整体完成度:</span>
            <span class="value">{{ overallProgress }}%</span>
          </div>
        </div>
      </div>
    </div>

    <!-- 中间部分：任务分布和成员统计 -->
    <div class="middle-section">
      <!-- 任务重要性分布 -->
      <div class="importance-distribution">
        <h3>任务重要性分布</h3>
        <div class="chart-container">
          <div class="donut-chart">
            <div class="chart-segments">
              <div
                class="segment important-urgent"
                style="--percentage: 30%"
              ></div>
              <div
                class="segment important-not-urgent"
                style="--percentage: 25%"
              ></div>
              <div
                class="segment not-important-urgent"
                style="--percentage: 15%"
              ></div>
              <div
                class="segment not-important-not-urgent"
                style="--percentage: 30%"
              ></div>
            </div>
            <div class="chart-center">
              <div class="center-text">总计</div>
              <div class="center-number">{{ totalTasks }}</div>
            </div>
          </div>
          <div class="chart-legend">
            <div class="legend-item">
              <div class="legend-color important-urgent"></div>
              <span>重要紧急 30%</span>
            </div>
            <div class="legend-item">
              <div class="legend-color important-not-urgent"></div>
              <span>重要不紧急 25%</span>
            </div>
            <div class="legend-item">
              <div class="legend-color not-important-urgent"></div>
              <span>不重要紧急 15%</span>
            </div>
            <div class="legend-item">
              <div class="legend-color not-important-not-urgent"></div>
              <span>不重要不紧急 30%</span>
            </div>
          </div>
        </div>
      </div>

      <!-- 成员工作量统计 -->
      <div class="member-statistics">
        <div class="stat-header">
          <h3>成员工作量统计</h3>
          <div class="task-selector">
            <span class="current-task">{{ currentTaskName }}</span>
            <a-button size="small" @click="switchTask">切换</a-button>
          </div>
        </div>
        <div class="member-table">
          <div class="table-header">
            <div class="header-cell">成员</div>
            <div class="header-cell">执行任务数</div>
            <div class="header-cell">完成率</div>
          </div>
          <div
            v-for="member in memberStats"
            :key="member.name"
            class="table-row"
          >
            <div class="table-cell">{{ member.name }}</div>
            <div class="table-cell">{{ member.taskCount }}</div>
            <div class="table-cell">
              <div class="completion-bar">
                <div
                  class="completion-fill"
                  :style="{ width: member.completionRate + '%' }"
                ></div>
                <span class="completion-text"
                  >{{ member.completionRate }}%</span
                >
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 风险预警 -->
    <div class="risk-warning-section">
      <h3>风险预警·逾期任务清单</h3>
      <div class="overdue-table">
        <div class="table-header">
          <div class="header-cell">任务名称</div>
          <div class="header-cell">负责人</div>
          <div class="header-cell">截止时间</div>
          <div class="header-cell">逾期天数</div>
        </div>
        <div v-for="task in overdueTasks" :key="task.id" class="table-row">
          <div class="table-cell">{{ task.taskName }}</div>
          <div class="table-cell">{{ task.responsiblePerson }}</div>
          <div class="table-cell">{{ task.deadline }}</div>
          <div class="table-cell overdue-days">{{ task.overdueDays }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";

// 总任务完成进度
const overallProgress = ref(75);
const totalTasks = ref(5);

// 成员工作量统计
const memberStats = ref([
  {
    name: "谭满",
    taskCount: 8,
    completionRate: 80,
  },
  {
    name: "张三",
    taskCount: 5,
    completionRate: 60,
  },
  {
    name: "李四",
    taskCount: 3,
    completionRate: 50,
  },
]);
const currentTaskName = ref('撰写"教研活动计划"草案');
const switchTask = () => {
  // 简单轮换数据示例
  if (currentTaskName.value.includes("教研")) {
    currentTaskName.value = "定制某某计划";
    memberStats.value = [
      { name: "谭满", taskCount: 6, completionRate: 70 },
      { name: "张三", taskCount: 2, completionRate: 40 },
      { name: "李四", taskCount: 4, completionRate: 55 },
    ];
  } else {
    currentTaskName.value = '撰写"教研活动计划"草案';
    memberStats.value = [
      { name: "谭满", taskCount: 8, completionRate: 80 },
      { name: "张三", taskCount: 5, completionRate: 60 },
      { name: "李四", taskCount: 3, completionRate: 50 },
    ];
  }
};

// 逾期任务
const overdueTasks = ref([
  {
    id: 1,
    taskName: "定制某某计划",
    responsiblePerson: "谭满",
    deadline: "5月11日",
    overdueDays: "2天",
  },
]);
</script>

<style scoped>
.statistics {
  background: white;
  border-radius: 8px;
  padding: 20px;
  min-height: calc(100vh - 40px);
}

.overall-progress-section {
  margin-bottom: 24px;
}

.overall-progress-section h2 {
  margin: 0 0 16px 0;
  font-size: 18px;
  font-weight: 600;
  color: #262626;
}

.progress-container {
  background: #fafafa;
  border-radius: 6px;
  padding: 20px;
}

.progress-info {
  display: flex;
  justify-content: space-between;
  margin-top: 16px;
}

.info-item {
  display: flex;
  align-items: center;
  gap: 8px;
}

.info-item .label {
  color: #595959;
}

.info-item .value {
  font-weight: 600;
  color: #262626;
}

.middle-section {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
  margin-bottom: 24px;
}

.importance-distribution,
.member-statistics {
  background: #fafafa;
  border-radius: 6px;
  padding: 20px;
}

.importance-distribution h3,
.member-statistics h3 {
  margin: 0 0 16px 0;
  font-size: 16px;
  font-weight: 600;
  color: #262626;
}

.chart-container {
  display: flex;
  align-items: center;
  gap: 24px;
}

.donut-chart {
  position: relative;
  width: 120px;
  height: 120px;
}

.chart-segments {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  position: relative;
  background: conic-gradient(
    #ff4d4f 0deg 108deg,
    #fa8c16 108deg 198deg,
    #1890ff 198deg 234deg,
    #52c41a 234deg 360deg
  );
}

.chart-center {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background: white;
  border-radius: 50%;
  width: 60px;
  height: 60px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

.center-text {
  font-size: 10px;
  color: #8c8c8c;
}

.center-number {
  font-size: 16px;
  font-weight: 600;
  color: #262626;
}

.chart-legend {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: #595959;
}

.legend-color {
  width: 12px;
  height: 12px;
  border-radius: 2px;
}

.legend-color.important-urgent {
  background: #ff4d4f;
}

.legend-color.important-not-urgent {
  background: #fa8c16;
}

.legend-color.not-important-urgent {
  background: #1890ff;
}

.legend-color.not-important-not-urgent {
  background: #52c41a;
}

.stat-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.task-selector {
  display: flex;
  align-items: center;
  gap: 8px;
}

.current-task {
  font-size: 12px;
  color: #595959;
}

.member-table {
  background: white;
  border-radius: 4px;
  overflow: hidden;
}

.table-header {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  background: #f5f5f5;
  padding: 8px 12px;
  font-weight: 500;
  font-size: 12px;
  color: #262626;
}

.table-row {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  padding: 8px 12px;
  border-bottom: 1px solid #f0f0f0;
  font-size: 12px;
}

.table-row:last-child {
  border-bottom: none;
}

.table-cell {
  display: flex;
  align-items: center;
}

.completion-bar {
  position: relative;
  width: 100%;
  height: 16px;
  background: #f0f0f0;
  border-radius: 8px;
  overflow: hidden;
}

.completion-fill {
  height: 100%;
  background: #1890ff;
  border-radius: 8px;
  transition: width 0.3s ease;
}

.completion-text {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-size: 10px;
  color: #262626;
  font-weight: 500;
}

.risk-warning-section {
  background: #fafafa;
  border-radius: 6px;
  padding: 20px;
}

.risk-warning-section h3 {
  margin: 0 0 16px 0;
  font-size: 16px;
  font-weight: 600;
  color: #262626;
}

.overdue-table {
  background: white;
  border-radius: 4px;
  overflow: hidden;
}

.overdue-table .table-header {
  grid-template-columns: 2fr 1fr 1fr 1fr;
}

.overdue-table .table-row {
  grid-template-columns: 2fr 1fr 1fr 1fr;
}

.overdue-days {
  color: #ff4d4f;
  font-weight: 500;
}
</style>
