<template>
  <div class="taskListPane">
    <div class="filterToolbar">
      <div class="filterGroup" role="group" :aria-label="translate('任务筛选')">
        <button
          v-for="tab in filterTabs"
          :key="tab.key"
          type="button"
          class="filterChip"
          :class="{ active: filter === tab.key }"
          @click="emit('update:filter', tab.key)">
          <span>{{ translate(tab.label) }}</span>
          <span class="chipCount">{{ tab.count }}</span>
        </button>
      </div>
      <el-button size="small" text :loading="clearing" :disabled="!completedCount || clearing" @click="emit('clearCompleted')">
        清理已结束
      </el-button>
    </div>

    <div v-if="!filteredJobs.length" class="emptyJobs">
      暂无匹配任务
    </div>
    <div v-else class="rowsWrap">
      <taskRow
        v-for="job in filteredJobs"
        :key="job.id"
        :job="job"
        :selected="job.id === selectedJobId"
        @select="emit('selectJob', $event)" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { markMessages, translate } from "@toonflow/i18n/vue";
import type { TaskJob } from "./streamClient";
import taskRow from "./taskRow.vue";

export type TaskFilterKey = "all" | "active" | "error" | "done";

const props = defineProps<{
  jobs: TaskJob[];
  filter: TaskFilterKey;
  selectedJobId: string;
  clearing: boolean;
}>();

const emit = defineEmits<{
  "update:filter": [key: TaskFilterKey];
  selectJob: [jobId: string];
  clearCompleted: [];
}>();

const filterLabels = markMessages({
  all: "全部",
  active: "进行中",
  error: "错误/告警",
  done: "已完成",
});

const activeCount = computed(() => props.jobs.filter(j => j.status === "queued" || j.status === "submitting" || j.status === "running").length);
const errorCount = computed(() => props.jobs.filter(j => j.status === "failed" || j.status === "unknown_submission" || j.status === "cancelled").length);
const completedCount = computed(() => props.jobs.filter(j => j.status === "succeeded").length);

const filterTabs = computed(() => [
  { key: "all" as const, label: filterLabels.all, count: props.jobs.length },
  { key: "active" as const, label: filterLabels.active, count: activeCount.value },
  { key: "error" as const, label: filterLabels.error, count: errorCount.value },
  { key: "done" as const, label: filterLabels.done, count: completedCount.value },
]);

const filteredJobs = computed(() => {
  if (props.filter === "active") return props.jobs.filter(j => j.status === "queued" || j.status === "submitting" || j.status === "running");
  if (props.filter === "error") return props.jobs.filter(j => j.status === "failed" || j.status === "unknown_submission" || j.status === "cancelled");
  if (props.filter === "done") return props.jobs.filter(j => j.status === "succeeded");
  return props.jobs;
});
</script>

<style scoped lang="scss">
.taskListPane {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-height: 0;

  .filterToolbar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 6px;

    .filterGroup {
      display: flex;
      flex-wrap: wrap;
      gap: 4px;

      .filterChip {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 4px 8px;
        border: 1px solid var(--el-border-color);
        border-radius: 999px;
        background: transparent;
        color: var(--el-text-color-regular);
        font: inherit;
        font-size: 12px;
        cursor: pointer;

        &.active {
          border-color: var(--el-color-primary);
          color: var(--el-color-primary);
          background: var(--el-color-primary-light-9);
        }

        .chipCount {
          font-size: 11px;
          opacity: 0.8;
        }
      }
    }
  }

  .emptyJobs {
    padding: 24px 12px;
    text-align: center;
    color: var(--el-text-color-secondary);
    font-size: 12px;
    border: 1px dashed var(--el-border-color-lighter);
    border-radius: 6px;
  }

  .rowsWrap {
    display: flex;
    flex-direction: column;
    gap: 6px;
    max-height: 290px;
    overflow: auto;
  }
}
</style>
