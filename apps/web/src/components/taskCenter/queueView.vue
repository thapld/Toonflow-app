<template>
  <div class="queueViewPane">
    <header class="paneToolbar">
      <div class="backendsSummary">
        <el-tag v-for="item in backends" :key="item.backend" size="small" :type="backendTagType(item.status)" effect="plain">
          {{ item.backend }} · {{ item.accountsOnline }}/{{ item.accountsTotal }}
        </el-tag>
      </div>
      <div class="windowActions">
        <el-select :modelValue="statsWindow" size="small" class="windowSelect" @change="emit('update:statsWindow', $event)">
          <el-option label="1h" value="1h" />
          <el-option label="24h" value="24h" />
          <el-option label="7d" value="7d" />
        </el-select>
        <el-button size="small" :icon="IconRefresh" :loading="loading" @click="emit('refresh')">刷新</el-button>
      </div>
    </header>

    <div v-if="!lanes.length" class="emptyQueue">
      暂无队列通道数据
    </div>
    <div v-else class="tableScroll">
      <table class="queueTable">
        <thead>
          <tr>
            <th>通道 Lane</th>
            <th>运行中</th>
            <th>排队中</th>
            <th>最长等待</th>
            <th>中位耗时</th>
            <th>统计失败</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="lane in lanes" :key="lane.lane">
            <td class="laneName">{{ lane.lane }}</td>
            <td>{{ lane.running }}/{{ lane.maxRunning }}</td>
            <td>{{ lane.queued }}/{{ lane.maxQueued }}</td>
            <td>{{ formatSeconds(lane.oldestWaitSeconds) }}</td>
            <td>{{ medianText(lane.backend) }}</td>
            <td>{{ failText(lane.backend) }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <footer v-if="queue" class="concurrencyFooter">
      {{ t`当前 API Key 活跃任务: ${queue.apiKeyActive} · 全局运行中: ${queue.globalActive}/${queue.globalMax}` }}
    </footer>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { t } from "@toonflow/i18n/vue";
import { IconRefresh } from "@tabler/icons-vue";
import type { BackendHealthRow, QueueSnapshot, StatsResponse } from "./streamClient";

const props = defineProps<{
  queue: QueueSnapshot | null;
  stats: StatsResponse | null;
  backends: BackendHealthRow[];
  statsWindow: "1h" | "24h" | "7d";
  loading: boolean;
}>();

const emit = defineEmits<{
  "update:statsWindow": [value: "1h" | "24h" | "7d"];
  refresh: [];
}>();

const lanes = computed(() => props.queue?.lanes ?? []);

function backendTagType(status: BackendHealthRow["status"]): "success" | "warning" | "danger" | "info" {
  if (status === "online") return "success";
  if (status === "degraded") return "warning";
  if (status === "offline") return "danger";
  return "info";
}

function formatSeconds(sec: number | null): string {
  if (sec === null || !Number.isFinite(sec)) return "—";
  const rounded = Math.round(sec);
  if (rounded < 60) return `${rounded}s`;
  return `${Math.floor(rounded / 60)}m${String(rounded % 60).padStart(2, "0")}`;
}

function backendStats(backend: string) {
  return props.stats?.backends.find(item => item.backend === backend);
}

function medianText(backend: string): string {
  const row = backendStats(backend);
  if (!row || row.medianSeconds === null) return "—";
  return formatSeconds(row.medianSeconds);
}

function failText(backend: string): string {
  const row = backendStats(backend);
  if (!row) return "—";
  const hard = row.errorsByClass.hard ?? 0;
  return hard ? t`${row.failed}/${row.total} (配额 ${hard})` : `${row.failed}/${row.total}`;
}
</script>

<style scoped lang="scss">
.queueViewPane {
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 12px;

  .paneToolbar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 8px;

    .backendsSummary {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }

    .windowActions {
      display: flex;
      align-items: center;
      gap: 6px;

      .windowSelect {
        width: 78px;
      }
    }
  }

  .emptyQueue {
    padding: 20px 12px;
    text-align: center;
    color: var(--el-text-color-secondary);
    border: 1px dashed var(--el-border-color-lighter);
    border-radius: 6px;
  }

  .tableScroll {
    max-height: 260px;
    overflow: auto;
  }

  .queueTable {
    width: 100%;
    border-collapse: collapse;

    th,
    td {
      padding: 6px 8px;
      text-align: left;
      border-bottom: 1px solid var(--el-border-color-lighter);
      white-space: nowrap;
    }

    th {
      font-weight: 600;
      color: var(--el-text-color-secondary);
    }

    .laneName {
      font-weight: 500;
    }
  }

  .concurrencyFooter {
    color: var(--el-text-color-secondary);
    font-size: 12px;
  }
}
</style>
