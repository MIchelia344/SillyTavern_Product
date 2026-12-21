// 自动更新加载器（整段贴进酒馆助手脚本库）
// 每次启动查找最新版本。镜像可能还没同步标签，优先使用 GitHub 给出的同版提交编号。
// 注意：酒馆助手的脚本是普通脚本，不能写顶层 await，所以整体包在 async IIFE 里。
(async () => {
const REPO = "MIchelia344/SillyTavern_Product";
const BRANCH = "main";
const FILE = "dist/CrazyME/%E7%8A%B6%E6%80%81%E6%A0%8F%E6%94%B6%E7%BA%B3/index.js";
const FALLBACK = "v20261221-124136";
const LABEL = "[状态栏收纳]";
const TIMEOUT_MS = 3500;
// jsdelivr 和国内常见的同构镜像，按顺序试；前面几个在国内可能超时，由后面兜底。
const MIRRORS = [
  "https://testingcf.jsdelivr.net/gh/",
  'https://fastly.jsdelivr.net/gh/',
  'https://gcore.jsdelivr.net/gh/',
  'https://cdn.jsdelivr.net/gh/',
  'https://jsd.onmicrosoft.cn/gh/',
  'https://jsdelivr.b-cdn.net/gh/',
].filter((value, index, all) => all.indexOf(value) === index);

function fileUrl(base, ref) {
  return `${base}${REPO}@${ref}/${FILE}`;
}

// 网络不通时必须能自己超时：GitHub API 在某些网络环境下会一直挂着，
// 没有超时就会卡在这里，永远走不到下面的 import。
async function fetchJson(url) {
  const res = await fetch(url, { cache: 'no-store', signal: AbortSignal.timeout(TIMEOUT_MS) });
  return res.ok ? res.json() : null;
}

// 多镜像并行问 latest.json，全部失败最多拖 TIMEOUT_MS，不会把加载卡死。
async function tagsFromMirrors() {
  const urls = MIRRORS.map(base => `${base}${REPO}@${BRANCH}/latest.json`);
  const results = await Promise.allSettled(
    urls.map(async url => {
      const info = await fetchJson(url);
      return info?.version;
    }),
  );
  return results.filter(result => result.status === 'fulfilled' && result.value).map(result => result.value);
}

const isTag = value => typeof value === 'string' && /^v\d{8}-\d{6}$/.test(value);

async function tagsFromGitHub() {
  const tags = new Map();
  try {
    const list = await fetchJson(`https://api.github.com/repos/${REPO}/tags`);
    if (!Array.isArray(list)) return tags;
    for (const item of list) {
      if (!isTag(item?.name)) continue;
      const sha = item.commit?.sha;
      tags.set(item.name, typeof sha === 'string' && /^[0-9a-f]{40}$/.test(sha) ? sha : '');
    }
  } catch (error) {
    console.warn(LABEL + ' 读 GitHub tags 失败', error);
  }
  return tags;
}

// 镜像清单可能有缓存，GitHub 也可能不可达。按标签时间选择最新版本。
const [manifestTags, githubTags] = await Promise.all([tagsFromMirrors(), tagsFromGitHub()]);
let tag = [...manifestTags, ...githubTags.keys(), FALLBACK].filter(isTag).sort().at(-1) || FALLBACK;

// 同一时间只导入一个地址，避免多个镜像同时执行脚本。回退时重新匹配标签。
async function importFromMirrors(tagToLoad) {
  const sha = githubTags.get(tagToLoad);
  for (const ref of sha ? [sha, tagToLoad] : [tagToLoad]) {
    for (const base of MIRRORS) {
      const url = fileUrl(base, ref);
      try {
        await import(url);
        return url;
      } catch (error) {
        console.warn(LABEL + ' 镜像不可用', url, error);
      }
    }
  }
  return '';
}

console.info(LABEL + ' 加载版本', tag);
let url = await importFromMirrors(tag);
if (!url && tag !== FALLBACK) {
  console.warn(LABEL + ' 最新版本在所有镜像都失败，退回内置版本', FALLBACK);
  tag = FALLBACK;
  url = await importFromMirrors(tag);
}
if (url) {
  // 只有 import 完成才留下本次执行记录。验收在当前脚本 iframe 内读取，避免误用旧日志。
  globalThis.__tavernRelease = { tag, url };
  console.info(LABEL + ' 已从镜像加载', tag, url);
} else console.warn(LABEL + ' 所有镜像都加载失败，请检查网络或换镜像');
})();
