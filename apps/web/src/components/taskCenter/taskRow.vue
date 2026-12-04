<template>
  <button
    type="button"
    class="taskRow"
    :class="{ active: selected }"
    :data-status="job.status"
    @click="emit('select', job.id)">
    <span class="rowIcon" aria-hidden="true">
      <icon-bolt v-if="job.status === 'running' || job.status === 'submitting'" :size="15" />
      <icon-clock v-else-if="job.status === 'queued'" :size="15" />
      <icon-alert-triangle v-else-if="job.status === 'unknown_submission'" :size="15" />
      <icon-circle-check v-else-if="job.status === 'succeeded'" :size="15" />
      <icon-circle-x v-else :size="15" />
    </span>
    <span class="rowModel" :title="job.model">{{ job.model }}</span>
    <el-tag size="small" effect="plain" class="rowBackend">{{ job.backend }}</el-tag>
    <span class="rowProgress">{{ progressLabel }}</span>
    <span class="rowEta">{{ etaLabel }}</span>
  </button>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { t, translate } from "@toonflow/i18n/vue";
import { IconAlertTriangle, IconBolt, IconCircleCheck, IconCircleX, IconClock } from "@tabler/icons-vue";
import type { TaskJob } from "./streamClient";

const props = defineProps<{ job: TaskJob; selected: boolean }>();
const emit = defineEmits<{ select: [jobId: string] }>();

function formatDurationSeconds(seconds: number | null): string {
  if (seconds === null || !Number.isFinite(seconds) || seconds < 0) return "—";
  const rounded = Math.round(seconds);
  if (rounded < 60) return `${rounded}s`;
  const mins = Math.floor(rounded / 60);
  const secs = rounded % 60;
  return secs ? `${mins}m${String(secs).padStart(2, "0")}` : `${mins}m`;
}

const progressLabel = computed(() => {
  const { status, progress, queuePosition, error } = props.job;
  if (status === "running" || status === "submitting") return `${Math.round(progress * 100)}%`;
  if (status === "queued") return queuePosition !== null ? t`排队 #${queuePosition}` : translate("排队中");
  if (status === "succeeded") return translate("已完成");
  if (status === "cancelled") return translate("已取消");
  if (status === "unknown_submission") return translate("提交状态未知");
  return error?.code || translate("失败");
});

const etaLabel = computed(() => {
  if (props.job.status === "running" || props.job.status === "queued") {
    return props.job.etaSeconds !== null ? `ETA ${formatDurationSeconds(props.job.etaSeconds)}` : "—";
  }
  return props.job.step || "";
});
</script>

<style scoped lang="scss">
.taskRow {
  width: 100%;
  display: grid;
  grid-template-columns: 20px minmax(0, 1.3fr) auto auto minmax(54px, auto);
  align-items: center;
  gap: 8px;
  padding: 8px 10px;
  border: 1px solid var(--el-border-color-lighter);
  border-radius: 6px;
  background: var(--el-bg-color);
  color: var(--el-text-color-primary);
  font: inherit;
  font-size: 12px;
  text-align: left;
  cursor: pointer;

  &:hover {
    border-color: var(--el-border-color);
    background: var(--el-fill-color-light);
  }

  &.active {
    border-color: var(--el-color-primary);
    background: var(--el-color-primary-light-9);
  }

  .rowIcon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    color: var(--el-text-color-secondary);
  }

  &[data-status="running"] .rowIcon,
  &[data-status="submitting"] .rowIcon {
    color: var(--el-color-primary);
  }

  &[data-status="succeeded"] .rowIcon {
    color: var(--el-color-success);
  }

  &[data-status="failed"] .rowIcon,
  &[data-status="cancelled"] .rowIcon {
    color: var(--el-color-danger);
  }

  &[data-status="unknown_submission"] {
    border-color: var(--el-color-warning-light-5);
    background: var(--el-color-warning-light-9);

    .rowIcon,
    .rowProgress {
      color: var(--el-color-warning-dark-2);
      font-weight: 600;
    }
  }

  .rowModel {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-weight: 500;
  }

  .rowProgress {
    color: var(--el-text-color-regular);
    font-variant-numeric: tabular-nums;
  }

  .rowEta {
    color: var(--el-text-color-secondary);
    text-align: right;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
}
</style>
