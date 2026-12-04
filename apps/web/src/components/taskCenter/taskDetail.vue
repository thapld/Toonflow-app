<template>
  <aside v-if="job" class="taskDetailPane">
    <header class="detailHeader">
      <div class="detailTitle">
        <strong class="detailId" :title="job.id">{{ job.id }}</strong>
        <el-tag size="small" :type="statusType">{{ job.status }}</el-tag>
      </div>
      <div class="detailActions">
        <el-button size="small" :icon="IconCopy" @click="emit('copyId', job.id)">复制 ID</el-button>
        <el-button v-if="canCancel" size="small" type="danger" plain :loading="busyAction" @click="emit('cancel', job)">取消</el-button>
        <el-button v-if="canRetry" size="small" type="warning" :loading="busyAction" @click="emit('retry', job)">重试</el-button>
      </div>
    </header>

    <el-alert
      v-if="job.status === 'unknown_submission'"
      type="warning"
      showIcon
      :closable="false"
      title="不确定上游是否已接收此请求；手动重试将创建新任务并可能消耗额度或 Dola 每日点数，请确认后再重试。" />

    <div class="metaGrid">
      <div class="metaRow"><span class="metaKey">Backend</span><span>{{ job.backend }} · {{ job.model }}</span></div>
      <div class="metaRow"><span class="metaKey">尝试次数</span><span>{{ t`${job.attempts.length} 次` }}</span></div>
      <div v-if="batchSummary" class="metaRow"><span class="metaKey">批次进度</span><span>{{ batchSummary }}</span></div>
      <div v-if="job.retryOf" class="metaRow"><span class="metaKey">重试自</span><code>{{ job.retryOf }}</code></div>
    </div>

    <div v-if="job.error" class="errorBox" role="alert">
      <div class="errorCode">{{ job.error.code }} ({{ job.error.class }})</div>
      <div class="errorMsg">{{ job.error.message }}</div>
    </div>

    <details v-if="job.attempts.length" class="attemptsLog" open>
      <summary>{{ t`执行记录 (${job.attempts.length})` }}</summary>
      <div class="attemptRows">
        <div v-for="attempt in job.attempts" :key="attempt.n" class="attemptRow">
          <span>#{{ attempt.n }}</span>
          <span>{{ attempt.account || "—" }}</span>
          <span>{{ attempt.outcome || "running" }}</span>
          <span v-if="attempt.errorClass" class="attemptErr">{{ attempt.errorClass }}</span>
        </div>
      </div>
    </details>
  </aside>
  <aside v-else class="taskDetailPane emptyDetail">
    选择左侧任一任务查看详情、日志或操作。
  </aside>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { t } from "@toonflow/i18n/vue";
import { IconCopy } from "@tabler/icons-vue";
import type { TaskJob } from "./streamClient";

const props = defineProps<{ job?: TaskJob; jobs: TaskJob[]; busyAction: boolean }>();
const emit = defineEmits<{
  copyId: [id: string];
  cancel: [job: TaskJob];
  retry: [job: TaskJob];
}>();

const canCancel = computed(() => !!props.job && (props.job.status === "queued" || props.job.status === "submitting" || props.job.status === "running"));
const canRetry = computed(() => !!props.job && (props.job.status === "failed" || props.job.status === "unknown_submission"));

const statusType = computed<"info" | "warning" | "success" | "danger">(() => {
  if (!props.job) return "info";
  if (props.job.status === "succeeded") return "success";
  if (props.job.status === "unknown_submission") return "warning";
  if (props.job.status === "failed" || props.job.status === "cancelled") return "danger";
  return "info";
});

const batchSummary = computed(() => {
  if (!props.job?.batchId) return "";
  const inBatch = props.jobs.filter(item => item.batchId === props.job!.batchId);
  const doneCount = inBatch.filter(item => item.status === "succeeded").length;
  const total = props.job.batchSize ?? inBatch.length;
  return `${props.job.batchId}: ${doneCount}/${total}`;
});
</script>

<style scoped lang="scss">
.taskDetailPane {
  padding: 10px 12px;
  border: 1px solid var(--el-border-color-lighter);
  border-radius: 6px;
  background: var(--el-fill-color-blank);
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 12px;
  min-width: 0;

  &.emptyDetail {
    justify-content: center;
    align-items: center;
    color: var(--el-text-color-secondary);
  }

  .detailHeader {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: 6px;

    .detailTitle {
      display: flex;
      align-items: center;
      gap: 6px;
      min-width: 0;

      .detailId {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        max-width: 190px;
      }
    }

    .detailActions {
      display: flex;
      gap: 6px;
    }
  }

  .metaGrid {
    display: grid;
    gap: 4px;

    .metaRow {
      display: flex;
      justify-content: space-between;
      gap: 8px;

      .metaKey {
        color: var(--el-text-color-secondary);
      }
    }
  }

  .errorBox {
    padding: 8px;
    border-radius: 6px;
    background: var(--el-color-danger-light-9);
    color: var(--el-color-danger);

    .errorCode {
      font-weight: 600;
      margin-bottom: 2px;
    }

    .errorMsg {
      word-break: break-word;
    }
  }

  .attemptsLog {
    .attemptRows {
      margin-top: 4px;
      display: flex;
      flex-direction: column;
      gap: 3px;

      .attemptRow {
        display: grid;
        grid-template-columns: 30px 1fr auto auto;
        gap: 6px;
        padding: 3px 6px;
        border-radius: 4px;
        background: var(--el-fill-color-light);

        .attemptErr {
          color: var(--el-color-danger);
        }
      }
    }
  }
}
</style>
