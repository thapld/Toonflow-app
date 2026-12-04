import type { Skill, ToolDefinition } from "@earendil-works/pi-coding-agent";
import type { Locale } from "@toonflow/i18n";
import { getPromptBundle } from "@/agent/runtime/prompts";
import { defaultSystemPrompt, replyLanguageInstruction } from "@/agent/runtime/prompts/zhCn";
import { getLocale } from "@/lib/i18n";

export { defaultSystemPrompt, replyLanguageInstruction };

export const maxSystemPromptLength = 50000;

export function getDefaultSystemPrompt(locale: Locale = getLocale()) {
  return getPromptBundle(locale).defaultSystemPrompt;
}

export function getReplyLanguageInstruction(locale: Locale = getLocale()) {
  return getPromptBundle(locale).replyLanguageInstruction;
}

type PromptTool = Pick<ToolDefinition, "name" | "description" | "promptSnippet" | "promptGuidelines">;

type SystemPromptOptions = {
  systemPrompt?: string;
  tools: readonly PromptTool[];
  skills?: readonly Pick<Skill, "disableModelInvocation">[];
  platform: string;
  now?: Date;
  locale?: Locale;
};

export function buildSystemPrompt({ systemPrompt, tools, skills = [], platform, now = new Date(), locale = getLocale() }: SystemPromptOptions) {
  const toolGroups = new Map<string, string[]>();
  for (const tool of tools) {
    const summary = tool.promptSnippet?.trim() || tool.description.trim();
    toolGroups.set(summary, [...(toolGroups.get(summary) ?? []), tool.name]);
  }
  const separator = locale === "zh-CN" || locale === "zh-TW" ? "、" : ", ";
  const toolLines = [...toolGroups].map(([summary, toolNames]) => `- ${toolNames.join(separator)}: ${summary}`);

  const guidelines = [...new Set(tools.flatMap(tool => tool.promptGuidelines ?? []).map(text => text.trim()).filter(Boolean))];
  const values: Record<string, string | boolean> = {
    // ACT: 技能目录由 SDK 注入，技能操作器启用时使用工具自身的规则。
    skills: !tools.some(tool => tool.name === "skillOperator") && skills.some(skill => !skill.disableModelInvocation) && tools.some(tool => tool.name === "read"),
    tools: toolLines.join("\n"),
    guidelines: guidelines.map(text => `- ${text}`).join("\n"),
    environment: JSON.stringify({
      date: now.toLocaleDateString("sv-SE"),
      timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      platform,
    }),
  };
  // ACT: 只支持单层条件块，需要嵌套时再使用模板库；先处理条件再插值，避免解析工具文案中的占位符。
  return (systemPrompt?.trim() ? systemPrompt : getDefaultSystemPrompt(locale))
    .replace(/{{([#^])(\w+)}}([\s\S]*?){{\/\2}}/g, (_, condition, key, content) => Boolean(values[key]) === (condition === "#") ? content : "")
    .replace(/{{(\w+)}}/g, (_, key) => String(values[key] ?? ""));
}
