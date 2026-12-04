<template>
  <aside v-if="configured" class="taskCenterHost" :aria-label="translate('任务中心')">
    <section v-if="expanded" class="taskDrawer" role="region" :aria-label="translate('任务中心面板')">
      <header class="drawerHeader">
        <span class="drawerTitle">任务中心 · flow-router</span>
        <el-button text size="small" :icon="IconX" :aria-label="translate('收起')" @click="expanded = false" />
      </header>
      <el-tabs v-model="activeTab" class="drawerTabs">
        <el-tab-pane :label="translate('任务进度')" name="jobs">
          <div class="jobsLayout">
            <taskList
              :jobs="jobs"
              :filter="filter"
              :selectedJobId="selectedJobId"
              :clearing="clearingCompleted"
              @update:filter="filter = $event"
              @selectJob="selectJob"
              @clearCompleted="handleClearCompleted" />
            <taskDetail
              :job="selectedJob"
              :jobs="jobs"
              :busyAction="actionBusy"
              @copyId="copyJobId"
              @cancel="handleCancel"
              @retry="handleRetry" />
          </div>
        </el-tab-pane>
        <el-tab-pane :label="translate('账号状态')" name="accounts">
          <accountList
            :accounts="accounts"
            :unreachableBackends="unreachableBackends"
            :loading="loadingMeta"
            :lastFetchedAt="accountsFetchedAt"
            @refresh="loadAccounts(true)" />
        </el-tab-pane>
        <el-tab-pane :label="translate('队列与统计')" name="queue">
          <queueView
            :queue="queue"
            :stats="stats"
            :backends="backends"
            :statsWindow="statsWindow"
            :loading="loadingMeta"
            @update:statsWindow="changeStatsWindow"
            @refresh="loadQueueAndStats" />
        </el-tab-pane>
      </el-tabs>
    </section>

    <statusBar
      :runningCount="runningCount"
      :queuedCount="queuedCount"
      :unknownCount="unknownCount"
      :headlineText="headlineText"
      :connectionMode="connectionMode"
      :expanded="expanded"
      @toggle="expanded = !expanded" />
  </aside>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";
import axios from "axios";
import { ElMessage, ElMessageBox } from "element-plus";
import { IconX } from "@tabler/icons-vue";
import { t, translate } from "@toonflow/i18n/vue";
import statusBar from "./statusBar.vue";
import taskList, { type TaskFilterKey } from "./taskList.vue";
import taskDetail from "./taskDetail.vue";
import accountList from "./accountList.vue";
import queueView from "./queueView.vue";
import {
  cancelJob,
  clearCompletedJobs,
  fetchAccounts,
  fetchBackends,
  fetchJob,
  fetchRouterStatus,
  fetchStats,
  isTerminalStatus,
  retryJob,
  TaskStreamClient,
  type AccountRow,
  type BackendHealthRow,
  type ConnectionMode,
  type QueueSnapshot,
  type StatsResponse,
  type TaskJob,
} from "./streamClient";

const configured = ref(false);
const expanded = ref(false);
const activeTab = ref<"jobs" | "accounts" | "queue">("jobs");
const filter = ref<TaskFilterKey>("all");
const jobs = ref<TaskJob[]>([]);
const selectedJobId = ref("");
const queue = ref<QueueSnapshot | null>(null);
const accounts = ref<AccountRow[]>([]);
const unreachableBackends = ref<Record<string, string>>({});
const backends = ref<BackendHealthRow[]>([]);
const stats = ref<StatsResponse | null>(null);
const statsWindow = ref<"1h" | "24h" | "7d">("24h");
const accountsFetchedAt = ref(0);
const connectionMode = ref<ConnectionMode>("offline");
const loadingMeta = ref(false);
const clearingCompleted = ref(false);
const actionBusy = ref(false);
const notifiedBatches = new Set<string>();

let streamClient: TaskStreamClient | null = null;

const runningCount = computed(() => jobs.value.filter(j => j.status === "running" || j.status === "submitting").length);
const queuedCount = computed(() => jobs.value.filter(j => j.status === "queued").length);
const unknownCount = computed(() => jobs.value.filter(j => j.status === "unknown_submission").length);
const selectedJob = computed(() => jobs.value.find(j => j.id === selectedJobId.value));

const headlineText = computed(() => {
  const active = jobs.value.find(j => j.status === "running" || j.status === "submitting");
  if (!active) return "";
  return `${active.model} ${Math.round(active.progress * 100)}%`;
});

function checkBatchCompletions(allJobs: TaskJob[], silent = false) {
  const groups = new Map<string, TaskJob[]>();
  for (const job of allJobs) {
    if (!job.batchId) continue;
    const list = groups.get(job.batchId) ?? [];
    list.push(job);
    groups.set(job.batchId, list);
  }
  for (const [batchId, list] of groups) {
    if (notifiedBatches.has(batchId)) continue;
    const expectedSize = list[0]?.batchSize ?? list.length;
    if (list.length < expectedSize || !list.every(item => isTerminalStatus(item.status))) continue;
    notifiedBatches.add(batchId);
    if (silent) continue;
    const failedCount = list.filter(item => item.status !== "succeeded").length;
    if (failedCount > 0) {
      ElMessage.warning(t`批次 ${batchId} 已结束：${list.length - failedCount}/${list.length} 成功`);
    } else {
      ElMessage.success(t`批次 ${batchId} 已全部完成 (${list.length})`);
    }
  }
}

function sortJobs(list: TaskJob[]): TaskJob[] {
  return [...list].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

function upsertJob(job: TaskJob) {
  const idx = jobs.value.findIndex(item => item.id === job.id);
  if (idx >= 0) {
    const next = [...jobs.value];
    next[idx] = job;
    jobs.value = next;
  } else {
    jobs.value = sortJobs([job, ...jobs.value]);
  }
  if (!selectedJobId.value) selectedJobId.value = job.id;
  checkBatchCompletions(jobs.value);
}

function startStream() {
  if (streamClient) return;
  let hasBaselineSnapshot = false;
  streamClient = new TaskStreamClient({
    onJobsSnapshot: snapshot => {
      jobs.value = sortJobs(snapshot);
      if (!selectedJobId.value && jobs.value.length) selectedJobId.value = jobs.value[0]!.id;
      checkBatchCompletions(jobs.value, !hasBaselineSnapshot);
      hasBaselineSnapshot = true;
    },
    onJobUpdated: upsertJob,
    onJobDeleted: id => {
      jobs.value = jobs.value.filter(item => item.id !== id);
      if (selectedJobId.value === id) selectedJobId.value = jobs.value[0]?.id ?? "";
    },
    onQueueUpdated: nextQueue => { queue.value = nextQueue; },
    onConnectionMode: mode => { connectionMode.value = mode; },
  });
  streamClient.start();
}

function stopStream() {
  streamClient?.stop();
  streamClient = null;
}

async function refreshAvailability() {
  try {
    const snapshot = await fetchRouterStatus();
    configured.value = snapshot.configured;
    if (snapshot.configured) startStream();
    else {
      expanded.value = false;
      stopStream();
    }
  } catch {
    configured.value = false;
    stopStream();
  }
}

async function selectJob(jobId: string) {
  selectedJobId.value = jobId;
  try {
    upsertJob(await fetchJob(jobId));
  } catch { /* Keep cached SSE entry if lookup fails transiently. */ }
}

async function copyJobId(id: string) {
  try {
    await navigator.clipboard.writeText(id);
    ElMessage.success(translate("已复制任务 ID"));
  } catch {
    ElMessage.error(translate("复制失败"));
  }
}

function extractApiError(err: unknown): { status?: number; code?: string; message: string } {
  if (axios.isAxiosError<{ code?: number; data?: { error?: { code?: string; message?: string } }; message?: string }>(err)) {
    return {
      status: err.response?.status,
      code: err.response?.data?.data?.error?.code,
      message: err.response?.data?.message || err.message,
    };
  }
  return { message: err instanceof Error ? err.message : String(err) };
}

async function handleCancel(job: TaskJob) {
  actionBusy.value = true;
  try {
    let force = false;
    if (job.status === "running" || job.status === "submitting") {
      await ElMessageBox.confirm(
        translate("任务可能已在后端执行并产生费用，取消仅中止等待而无法撤回计费。确定强制取消？"),
        translate("确认取消任务"),
        { confirmButtonText: translate("强制取消"), cancelButtonText: translate("返回"), type: "warning" },
      );
      force = true;
    }
    const updated = await cancelJob(job.id, force);
    upsertJob(updated);
    ElMessage.success(translate("任务已取消"));
  } catch (err) {
    if (err === "cancel" || err === "close") return;
    const info = extractApiError(err);
    if (info.status === 409 && info.code === "requires_confirmation") {
      try {
        await ElMessageBox.confirm(
          translate("任务正在运行中，强制取消可能仍会消耗后端额度。确定继续？"),
          translate("确认取消任务"),
          { confirmButtonText: translate("强制取消"), cancelButtonText: translate("返回"), type: "warning" },
        );
        const forced = await cancelJob(job.id, true);
        upsertJob(forced);
        ElMessage.success(translate("任务已取消"));
      } catch { /* User dismissed second confirm or cancel failed. */ }
      return;
    }
    ElMessage.error(info.message);
  } finally {
    actionBusy.value = false;
  }
}

async function handleRetry(job: TaskJob) {
  actionBusy.value = true;
  try {
    let ack = false;
    if (job.status === "unknown_submission") {
      await ElMessageBox.confirm(
        translate("无法确认上游是否已接收原请求，重新提交可能消耗额外额度（Dola 计入每日点数）。确定创建新任务重试？"),
        translate("确认手动重试"),
        { confirmButtonText: translate("确认并重试"), cancelButtonText: translate("取消"), type: "warning" },
      );
      ack = true;
    }
    const created = await retryJob(job.id, ack);
    upsertJob(created);
    selectedJobId.value = created.id;
    ElMessage.success(translate("已创建重试任务"));
  } catch (err) {
    if (err !== "cancel" && err !== "close") ElMessage.error(extractApiError(err).message);
  } finally {
    actionBusy.value = false;
  }
}

async function handleClearCompleted() {
  clearingCompleted.value = true;
  try {
    const res = await clearCompletedJobs(false);
    ElMessage.success(t`已清理 ${res.deleted} 条已完成任务`);
    await streamClient?.syncSnapshot();
  } catch (err) {
    ElMessage.error(extractApiError(err).message);
  } finally {
    clearingCompleted.value = false;
  }
}

async function loadAccounts(forceRefresh = false) {
  loadingMeta.value = true;
  try {
    const payload = await fetchAccounts(forceRefresh);
    accounts.value = payload.data;
    unreachableBackends.value = payload.unreachableBackends ?? {};
    accountsFetchedAt.value = Date.now();
  } catch (err) {
    ElMessage.error(extractApiError(err).message);
  } finally {
    loadingMeta.value = false;
  }
}

async function loadQueueAndStats() {
  loadingMeta.value = true;
  try {
    const [nextStats, nextBackends] = await Promise.all([
      fetchStats(statsWindow.value),
      fetchBackends(),
      streamClient?.syncSnapshot() ?? Promise.resolve(),
    ]);
    stats.value = nextStats;
    backends.value = nextBackends;
  } catch (err) {
    ElMessage.error(extractApiError(err).message);
  } finally {
    loadingMeta.value = false;
  }
}

async function changeStatsWindow(nextWindow: "1h" | "24h" | "7d") {
  statsWindow.value = nextWindow;
  await loadQueueAndStats();
}

watch([expanded, activeTab], ([isExpanded, tab]) => {
  if (!isExpanded) return;
  if (tab === "accounts") void loadAccounts(false);
  else if (tab === "queue") void loadQueueAndStats();
});

const onProviderChanged = () => { void refreshAvailability(); };

onMounted(() => {
  void refreshAvailability();
  window.addEventListener("toonflow:provider-config-changed", onProviderChanged);
});

onBeforeUnmount(() => {
  window.removeEventListener("toonflow:provider-config-changed", onProviderChanged);
  stopStream();
});
</script>

<style scoped lang="scss">
.taskCenterHost {
  position: fixed;
  right: 18px;
  bottom: 14px;
  z-index: 1200;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
  max-width: calc(100vw - 36px);

  .taskDrawer {
    width: min(760px, calc(100vw - 36px));
    padding: 10px 14px 12px;
    border: 1px solid var(--el-border-color);
    border-radius: 10px;
    background: var(--el-bg-color-overlay);
    box-shadow: var(--el-box-shadow);

    .drawerHeader {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 4px;

      .drawerTitle {
        font-weight: 600;
        font-size: 13px;
      }
    }

    .jobsLayout {
      display: grid;
      grid-template-columns: minmax(0, 1.1fr) minmax(240px, 0.9fr);
      gap: 10px;

      @media (max-width: 720px) {
        grid-template-columns: 1fr;
      }
    }
  }
}
</style>
