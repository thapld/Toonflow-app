import { getLocale, t } from "@/lib/i18n";
import type { Locale } from "@toonflow/i18n";
import { existsSync, lstatSync, mkdir, readdirSync, readFile, readFileSync, realpath, realpathSync, stat, statSync } from "@toonflow/file";
import { createHash } from "node:crypto";
import { basename, dirname, join, relative, resolve, sep } from "node:path";
import { loadSkills, parseFrontmatter, type Skill } from "@earendil-works/pi-coding-agent";
import type { SkillContext, SkillLocation, SkillScope } from "@toonflow/tools-scaffold/runtime";
import conf from "@/utils/conf";
import { directory, isEnabled } from "@/utils/skills/files";
import { isWithin, lockWorkspaceFiles, resolveWorkspacePath, writeWorkspaceFile } from "@/utils/workspace/files";

const fromSource = import.meta.path.endsWith(".ts");
const defaultProjectDirectory = resolve(import.meta.dirname, fromSource ? "../../../../.." : "../..");
const defaultSkillsRoot = safeRealpath(resolve(defaultProjectDirectory, fromSource ? "packages/skills" : "build/skills"));
const defaultLocalesRoot = safeRealpath(resolve(defaultProjectDirectory, fromSource ? "packages/skillLocales" : "build/skillLocales"));
let configuredSkillsRoot = defaultSkillsRoot;
let configuredLocalesRoot = defaultLocalesRoot;

const fileHashCache = new Map<string, { mtimeMs: number; size: number; sha256: string }>();
const bundledFilesCache = new Map<string, string[]>();
const translatedMetaCache = new Map<string, { mtimeMs: number; size: number; description: string; displayName?: string }>();

function safeRealpath(path: string) {
  try { return existsSync(path) ? realpathSync(path) : resolve(path); }
  catch { return resolve(path); }
}

export function configureSkillLocalization(options: { skillsRoot?: string; skillLocalesRoot?: string }) {
  const skillsRoot = options.skillsRoot?.trim();
  const skillLocalesRoot = options.skillLocalesRoot?.trim();
  if (options.skillsRoot !== undefined && !skillsRoot) {
    throw new Error("skillsRoot 不能为空字符串");
  }
  if (skillsRoot) {
    configuredSkillsRoot = safeRealpath(skillsRoot);
    configuredLocalesRoot = safeRealpath(skillLocalesRoot ?? resolve(dirname(skillsRoot), "skillLocales"));
    return;
  }
  configuredSkillsRoot = defaultSkillsRoot;
  configuredLocalesRoot = safeRealpath(skillLocalesRoot ?? defaultLocalesRoot);
  if (!existsSync(configuredSkillsRoot) || !existsSync(configuredLocalesRoot)) {
    throw new Error(`未提供 skillsRoot 且默认本地化目录不存在：${configuredLocalesRoot}`);
  }
}

export function getSkillLocalesDirectory() {
  return existsSync(configuredLocalesRoot) ? configuredLocalesRoot : undefined;
}

export function resolveSkillLocaleLanguage(locale: Locale = getLocale()): "en" | "vi" | undefined {
  if (locale === "zh-CN") return undefined;
  return locale === "vi" ? "vi" : "en";
}

function sha256Cached(filePath: string): string | undefined {
  try {
    const info = statSync(filePath);
    if (!info.isFile()) return undefined;
    const cached = fileHashCache.get(filePath);
    if (cached && cached.mtimeMs === info.mtimeMs && cached.size === info.size) return cached.sha256;
    const sha256 = createHash("sha256").update(readFileSync(filePath)).digest("hex");
    if (fileHashCache.size >= 2000) fileHashCache.clear();
    fileHashCache.set(filePath, { mtimeMs: info.mtimeMs, size: info.size, sha256 });
    return sha256;
  } catch {
    return undefined;
  }
}

function collectSkillRelativeFiles(rootDir: string, skipOrderFile = false): string[] | undefined {
  const files: string[] = [];
  function walk(currentDir: string, prefix: string): boolean {
    let entries;
    try { entries = readdirSync(currentDir, { withFileTypes: true }); }
    catch { return false; }
    for (const entry of entries) {
      if (entry.isSymbolicLink()) return false;
      if (!prefix && entry.name === "old") continue;
      if (skipOrderFile && !prefix && entry.name === ".toonflowOrder.json") continue;
      const rel = prefix ? `${prefix}/${entry.name}` : entry.name;
      const fullPath = join(currentDir, entry.name);
      if (entry.isDirectory()) {
        if (!walk(fullPath, rel)) return false;
      } else if (entry.isFile()) {
        files.push(rel);
      }
    }
    return true;
  }
  return walk(rootDir, "") ? files.sort() : undefined;
}

function getBundledSkillFiles(bundledSkillDir: string): string[] | undefined {
  const cached = bundledFilesCache.get(bundledSkillDir);
  if (cached) return cached;
  const files = collectSkillRelativeFiles(bundledSkillDir, false);
  if (files) bundledFilesCache.set(bundledSkillDir, files);
  return files;
}

function isPristineBundledSkill(userSkillDir: string, bundledSkillDir: string): boolean {
  if (!existsSync(bundledSkillDir)) return false;
  const bundledFiles = getBundledSkillFiles(bundledSkillDir);
  const userFiles = collectSkillRelativeFiles(userSkillDir, true);
  if (!bundledFiles || !userFiles || bundledFiles.length !== userFiles.length) return false;
  for (let index = 0; index < bundledFiles.length; index++) {
    const rel = bundledFiles[index]!;
    if (userFiles[index] !== rel) return false;
    const userHash = sha256Cached(join(userSkillDir, rel));
    const bundledHash = sha256Cached(join(bundledSkillDir, rel));
    if (!userHash || !bundledHash || userHash !== bundledHash) return false;
  }
  return true;
}

function readTranslatedSkillMeta(filePath: string): { description: string; displayName?: string } | undefined {
  try {
    const info = lstatSync(filePath);
    if (!info.isFile() || info.isSymbolicLink()) return undefined;
    const cached = translatedMetaCache.get(filePath);
    if (cached && cached.mtimeMs === info.mtimeMs && cached.size === info.size) return cached;
    const { frontmatter } = parseFrontmatter(readFileSync(filePath, "utf8"));
    const description = typeof frontmatter.description === "string" && frontmatter.description.trim() ? frontmatter.description : "";
    if (!description) return undefined;
    const metadata = frontmatter.metadata && typeof frontmatter.metadata === "object" && !Array.isArray(frontmatter.metadata)
      ? frontmatter.metadata as Record<string, unknown>
      : undefined;
    const displayName = typeof metadata?.displayName === "string" && metadata.displayName.trim() ? metadata.displayName : undefined;
    const meta = { mtimeMs: info.mtimeMs, size: info.size, description, displayName };
    if (translatedMetaCache.size >= 500) translatedMetaCache.clear();
    translatedMetaCache.set(filePath, meta);
    return meta;
  } catch {
    return undefined;
  }
}

function localizeGlobalSkill(skill: Skill, globalSkillsDir: string, language: "en" | "vi"): Skill {
  const resolvedFile = safeRealpath(skill.filePath);
  const resolvedBase = safeRealpath(skill.baseDir);
  if (!isWithin(globalSkillsDir, resolvedFile) || basename(resolvedFile) !== "SKILL.md" || resolvedBase !== join(globalSkillsDir, skill.name)) {
    return skill;
  }
  const bundledSkillDir = join(configuredSkillsRoot, skill.name);
  const translatedDir = join(configuredLocalesRoot, language, skill.name);
  const translatedFile = join(translatedDir, "SKILL.md");
  if (!existsSync(translatedFile) || !isPristineBundledSkill(resolvedBase, bundledSkillDir)) {
    return skill;
  }
  const meta = readTranslatedSkillMeta(translatedFile);
  if (!meta) return skill;
  return {
    ...skill,
    description: meta.description,
    filePath: translatedFile,
    baseDir: translatedDir,
  };
}

export function localizeSkillEntry(skill: Skill, locale: Locale = getLocale()): Skill {
  const language = resolveSkillLocaleLanguage(locale);
  if (!language) return skill;
  return localizeGlobalSkill(skill, safeRealpath(directory()), language);
}

export function loadAgentSkills(cwd: string, scope?: SkillScope, locale: Locale = getLocale()) {
  if (scope !== undefined && scope !== "workspace" && scope !== "global") throw new Error("技能范围无效");
  const globalSkillsDir = safeRealpath(directory());
  const result = loadSkills({
    cwd,
    agentDir: join(cwd, ".agent"),
    includeDefaults: false,
    // 同名技能由工作区优先，列表与运行时共用 SDK 的扫描规则。
    skillPaths: [
      ...(scope !== "global" ? [join(cwd, "skill")] : []),
      ...(scope !== "workspace" ? [globalSkillsDir] : []),
    ].filter(existsSync),
  });
  const language = resolveSkillLocaleLanguage(locale);
  result.skills = result.skills
    .filter(skill => !isWithin(globalSkillsDir, safeRealpath(skill.filePath)) || isEnabled(skill.name))
    .map(skill => language ? localizeGlobalSkill(skill, globalSkillsDir, language) : skill);
  return result;
}

export function createSkillContext(cwd: string): SkillContext {
  const skillScope = (filePath: string): SkillScope => isWithin(join(cwd, "skill"), filePath) ? "workspace" : "global";

  async function locate(request: SkillLocation, create = false, readOnly = false) {
    const scope = create ? request.scope ?? "workspace" : request.scope;
    const skill = loadAgentSkills(cwd, scope).skills.find(skill => skill.name === request.name);
    if (!skill && !create) throw new Error(t`技能不存在：${request.name}`);
    if (!skill && (request.name.length > 64 || !/^[a-z][a-zA-Z0-9]*$/.test(request.name))) throw new Error("新技能名称必须为不超过 64 字符的小驼峰");
    const targetScope = scope ?? skillScope(skill!.filePath);
    const localesDirectory = getSkillLocalesDirectory();
    if (readOnly && skill && localesDirectory && isWithin(localesDirectory, safeRealpath(skill.baseDir))) {
      const actualLocales = await realpath(localesDirectory);
      const { path: skillDirectory } = await resolveWorkspacePath(actualLocales, relative(localesDirectory, safeRealpath(skill.baseDir)), false);
      const path = request.path ?? basename(skill.filePath);
      const candidate = resolve(skillDirectory, path);
      if (existsSync(candidate)) {
        const { path: target } = await resolveWorkspacePath(skillDirectory, path, false);
        const filePath = relative(skillDirectory, target).split(sep).join("/");
        return { name: request.name, scope: targetScope, path: filePath, target, manifest: basename(target).toLowerCase() === "skill.md" || target === safeRealpath(skill.filePath) };
      }
    }
    const root = await realpath(targetScope === "workspace" ? cwd : dirname(conf.path));
    const { path: scopeDirectory } = await resolveWorkspacePath(root, targetScope === "workspace" ? "skill" : "skills", true);
    const candidateBase = skill && isWithin(scopeDirectory, safeRealpath(skill.baseDir)) ? safeRealpath(skill.baseDir) : join(scopeDirectory, request.name);
    if (!isWithin(scopeDirectory, candidateBase)) throw new Error("技能目录超出指定范围");
    const { path: skillDirectory } = await resolveWorkspacePath(scopeDirectory, relative(scopeDirectory, candidateBase), true);
    const path = request.path ?? (skill ? basename(skill.filePath) : "SKILL.md");
    const { path: target } = await resolveWorkspacePath(skillDirectory, path, true);
    const filePath = relative(skillDirectory, target).split(sep).join("/");
    if (!skill && filePath !== "SKILL.md") throw new Error("请先创建技能的 SKILL.md，再添加参考资料");
    return { name: request.name, scope: targetScope, path: filePath, target, manifest: basename(target).toLowerCase() === "skill.md" || target === skill?.filePath };
  }

  async function write(request: SkillLocation & { content: string }, create: boolean, signal?: AbortSignal) {
    signal?.throwIfAborted();
    const { target, manifest, ...document } = await locate(request, create, false);
    if (manifest) {
      const { frontmatter } = parseFrontmatter(request.content);
      if (frontmatter.name !== request.name || typeof frontmatter.description !== "string" || !frontmatter.description.trim()) {
        throw new Error("SKILL.md 必须包含匹配的 name 和非空 description");
      }
    }
    const release = lockWorkspaceFiles([target]);
    try {
      if (!create && !(await stat(target)).isFile()) throw new Error("只能修改已有的普通文件");
      signal?.throwIfAborted();
      if (create) await mkdir(dirname(target), { recursive: true });
      signal?.throwIfAborted();
      await writeWorkspaceFile(target, request.content, create);
      return document;
    } finally { release(); }
  }

  return {
    list: scope => loadAgentSkills(cwd, scope).skills.map(({ name, description, filePath, disableModelInvocation }) => ({
      name, description, filePath, disableModelInvocation, scope: skillScope(filePath),
    })),
    async read(request, signal) {
      signal?.throwIfAborted();
      const { target, manifest, ...document } = await locate(request, false, true);
      if (!(await stat(target)).isFile()) throw new Error("只能读取普通文件");
      return { ...document, content: await readFile(target, { encoding: "utf8", signal }) };
    },
    create: (request, signal) => write(request, true, signal),
    update: (request, signal) => write(request, false, signal),
  };
}
