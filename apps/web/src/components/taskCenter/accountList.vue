<template>
  <div class="accountListPane">
    <header class="paneToolbar">
      <div class="paneHints">
        <span>仅展示只读状态；Muse 不提供额度，显示为 ?</span>
        <span v-if="lastFetchedText" class="staleNote">{{ lastFetchedText }}</span>
      </div>
      <el-button size="small" :icon="IconRefresh" :loading="loading" @click="emit('refresh')">刷新</el-button>
    </header>

    <div v-if="unreachableEntries.length" class="unreachableStrip">
      <el-tag v-for="[backend, reason] in unreachableEntries" :key="backend" size="small" type="warning" effect="plain" :title="reason">
        {{ t`${backend} 暂不可达` }}
      </el-tag>
    </div>

    <div v-if="!accounts.length" class="emptyAccounts">
      暂无账号统计信息，请检查后端配置并点击刷新。
    </div>
    <div v-else class="tableScroll">
      <table class="accountsTable">
        <thead>
          <tr>
            <th>Backend</th>
            <th>账号</th>
            <th>状态</th>
            <th>到期</th>
            <th>额度</th>
            <th>今日统计</th>
            <th>进行中</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="acc in accounts" :key="acc.id">
            <td><el-tag size="small" effect="plain">{{ acc.backend }}</el-tag></td>
            <td>{{ acc.label }}</td>
            <td>
              <el-tag size="small" :type="stateTagType(acc.state)">
                {{ translate(stateLabels[acc.state] ?? stateLabels.unknown) }}
              </el-tag>
            </td>
            <td>{{ formatExpiry(acc.expiresAt) }}</td>
            <td>{{ acc.credits ? `${acc.credits.remaining} ${acc.credits.unit}` : "?" }}</td>
            <td>{{ acc.today.succeeded }}✔ / {{ acc.today.failed }}✗</td>
            <td>{{ acc.inFlight }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { markMessages, t, translate } from "@toonflow/i18n/vue";
import { IconRefresh } from "@tabler/icons-vue";
import type { AccountRow } from "./streamClient";

const props = defineProps<{
  accounts: AccountRow[];
  unreachableBackends: Record<string, string>;
  loading: boolean;
  lastFetchedAt: number;
}>();

const emit = defineEmits<{ refresh: [] }>();

const stateLabels = markMessages<Record<AccountRow["state"], string>>({
  online: "在线",
  cooling: "冷却中",
  disabled: "已禁用",
  expired: "已过期",
  unknown: "未知",
});

const unreachableEntries = computed(() => Object.entries(props.unreachableBackends));

const lastFetchedText = computed(() => {
  if (!props.lastFetchedAt) return "";
  const secs = Math.max(0, Math.round((Date.now() - props.lastFetchedAt) / 1000));
  return t`数据更新于 ${secs} 秒前`;
});

function stateTagType(state: AccountRow["state"]): "success" | "warning" | "danger" | "info" {
  if (state === "online") return "success";
  if (state === "cooling") return "warning";
  if (state === "disabled" || state === "expired") return "danger";
  return "info";
}

function formatExpiry(raw: string | null): string {
  if (!raw) return "—";
  const ts = Date.parse(raw);
  if (!Number.isFinite(ts)) return raw;
  return new Date(ts).toLocaleString();
}
</script>

<style scoped lang="scss">
.accountListPane {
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

    .paneHints {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      color: var(--el-text-color-secondary);

      .staleNote {
        color: var(--el-text-color-regular);
      }
    }
  }

  .unreachableStrip {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }

  .emptyAccounts {
    padding: 20px 12px;
    text-align: center;
    color: var(--el-text-color-secondary);
    border: 1px dashed var(--el-border-color-lighter);
    border-radius: 6px;
  }

  .tableScroll {
    max-height: 280px;
    overflow: auto;
  }

  .accountsTable {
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
  }
}
</style>
