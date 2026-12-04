import type { Locale } from "@toonflow/i18n";
import * as en from "@/agent/runtime/prompts/en";
import * as vi from "@/agent/runtime/prompts/vi";
import * as zhCn from "@/agent/runtime/prompts/zhCn";

export type PromptBundle = {
  defaultSystemPrompt: string;
  replyLanguageInstruction: string;
  globalAgentsHeading: string;
  globalMemoryHeading: string;
  globalMemoryIntro: string;
  childRoleInstruction: (task: { file: string; name: string; task: string }) => string;
  scheduledTaskInstruction: string;
};

const promptBundles: Partial<Record<Locale, PromptBundle>> = {
  "zh-CN": zhCn,
  vi,
  en,
};

export function getPromptBundle(locale: Locale): PromptBundle {
  return promptBundles[locale] ?? en;
}
