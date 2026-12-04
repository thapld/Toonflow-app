<template>
  <button
    type="button"
    class="taskStatusBar"
    :class="{ warningState: unknownCount > 0 }"
    :aria-expanded="expanded"
    :aria-label="translate('打开或收起任务中心')"
    @click="emit('toggle')">
    <span class="barLeft">
      <icon-bolt :size="15" aria-hidden="true" />
      <span class="barSummary">{{ summaryLabel }}</span>
      <span v-if="headlineText" class="barHeadline">· {{ headlineText }}</span>
    </span>
    <span class="barRight">
      <span class="connIndicator" :data-mode="connectionMode">
        <span class="connDot" aria-hidden="true" />
        <span>{{ translate(modeLabels[connectionMode]) }}</span>
      </span>
      <icon-chevron-down v-if="expanded" :size="15" aria-hidden="true" />
      <icon-chevron-up v-else :size="15" aria-hidden="true" />
    </span>
  </button>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { markMessages, t, translate } from "@toonflow/i18n/vue";
import { IconBolt, IconChevronDown, IconChevronUp } from "@tabler/icons-vue";
import type { ConnectionMode } from "./streamClient";

const props = defineProps<{
  runningCount: number;
  queuedCount: number;
  unknownCount: number;
  headlineText: string;
  connectionMode: ConnectionMode;
  expanded: boolean;
}>();

const emit = defineEmits<{ toggle: [] }>();

const modeLabels = markMessages<Record<ConnectionMode, string>>({
  sse: "实时",
  polling: "轮询",
  offline: "离线",
});

const summaryLabel = computed(() => {
  const base = t`${props.runningCount} 运行中 · ${props.queuedCount} 排队中`;
  return props.unknownCount > 0 ? t`${base} · ${props.unknownCount} 待确认` : base;
});
</script>

<style scoped lang="scss">
.taskStatusBar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 6px 12px;
  border: 1px solid var(--el-border-color);
  border-radius: 999px;
  background: var(--el-bg-color-overlay);
  color: var(--el-text-color-primary);
  box-shadow: var(--el-box-shadow-light);
  font: inherit;
  font-size: 12px;
  cursor: pointer;

  &.warningState {
    border-color: var(--el-color-warning);
  }

  .barLeft {
    display: flex;
    align-items: center;
    gap: 6px;
    min-width: 0;

    .barSummary {
      font-weight: 500;
      white-space: nowrap;
    }

    .barHeadline {
      color: var(--el-text-color-secondary);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      max-width: 240px;
    }
  }

  .barRight {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-shrink: 0;

    .connIndicator {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      color: var(--el-text-color-secondary);

      .connDot {
        width: 7px;
        height: 7px;
        border-radius: 50%;
        background: var(--el-color-info);
      }

      &[data-mode="sse"] .connDot {
        background: var(--el-color-success);
      }

      &[data-mode="polling"] .connDot {
        background: var(--el-color-warning);
      }

      &[data-mode="offline"] .connDot {
        background: var(--el-color-danger);
      }
    }
  }
}
</style>
