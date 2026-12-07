# AI 维护交接

> 所有 AI 开始维护前先读本文件。目标：让新 AI 在不读取全部历史对话的情况下安全接手。

## 文档硬限制

- 本文件最大 **16 KiB（16,384 字节）**、**220 行**；`npm run check:handoff` 和生产构建会强制检查。
- 只记录当前有效信息，不复制完整翻译、代码、终端日志或聊天记录。翻译唯一源码是 `src/data.ts`；飞书文档用于审阅，不是代码数据源。
- “最近变更”最多 5 条，每条一行且不超过 160 字；新增第 6 条时删除最旧条。“待办/已知问题”合计最多 8 条，解决后立即删除。
- 接近上限时先压缩或删除旧历史，不得删除文档硬限制、运行命令、架构、发布流程和当前链接。
- 禁止写入密码、令牌、Cookie、个人账号信息及本地绝对路径。

## 项目概览

- 名称：现场口译训练；用途：铝模参观的中文到英文句子与术语练习。
- 技术：React 19、TypeScript、Vite 7、Tailwind CSS 3、vite-plugin-pwa。
- 形态：纯前端 PWA，无后端、无账号、无 API；英语发音使用设备浏览器的 `speechSynthesis`。
- 数据：`src/data.ts` 有 38 个句子（每句固定 3 个英文版本，从难到易）和 40 个术语。
- 主界面与全部练习逻辑：`src/App.tsx`；样式：`src/App.css`、`src/index.css`。
- 本地存储键：`snto-interpreting-session-v1`、`snto-interpreting-bookmarks-v1`。变更结构时应升级键或做兼容迁移。

## 常用命令

```bash
npm ci
npm run dev
npm run build          # 先检查交接文件，再执行 TypeScript 与 PWA 生产构建
npm run lint
npm run preview
npm run export:feishu  # 从 src/data.ts 重新生成飞书导入文档
```

## 维护规则

- 改翻译只改 `src/data.ts`，保持句子 `id` 稳定及 `en` 三项顺序；随后运行 `npm run export:feishu`，重新导入或同步飞书。
- 不新增翻译副本到本交接文件。修改翻译后核对中文含义、术语一致性、数字和单位；不要擅自改变事实表述。
- 练习支持句子/词汇、章节筛选、顺序/随机、不熟标记、进度恢复、三版答案及发音；改动后至少走通这些核心流程。
- PWA 配置在 `vite.config.ts`。当前使用相对路径，适配 GitHub Pages 子目录；不要改成会失效的绝对站点路径。
- 修改功能后更新 README 和本文件的当前状态；运行构建、相关检查及真实浏览器验证。
- `src/components/ui/` 是通用模板组件，本应用主流程未直接使用；不要为清理 lint 而大规模改写无关组件。

## 发布与外部记录

- GitHub 仓库：https://github.com/Hue-CN-HN/snto-interpreting-trainer （公开）。
- 手机安装/访问链接：https://hue-cn-hn.github.io/snto-interpreting-trainer/
- 飞书文档：https://my.feishu.cn/wiki/CnzrwNZU8iALe2kzELscwnQdnpc ；导入源为 `docs/feishu-handoff.md`，内含完整中英文内容、术语表和简短维护记录。
- 发布：`main` 分支推送触发 `.github/workflows/deploy.yml`，由 GitHub Actions 部署 Pages。
- 手机安装：Android 用 Chrome 菜单“安装应用/添加到主屏幕”；iPhone 用 Safari“分享 → 添加到主屏幕”。

## 验证基线（2026-12-07）

- `npm run build`：通过；生成 Service Worker、Web App Manifest 和离线预缓存。
- `npm run lint`：既有模板组件有 8 个错误（7 个 Fast Refresh 导出规则、1 个 `sidebar.tsx` 渲染纯度规则）；应用自有文件未报错。
- GitHub 源码、飞书在线文档和 Pages 公开部署均已完成；首页、Manifest、Service Worker 已在线核验。
- 本地已验证三版答案、不熟标记、词汇练习和进度恢复；移动布局正常，真实手机触控/安装仍待用户复核。

## 最近变更（最多 5 条）

- 2026-12-07：建立 AI 交接约束、飞书导出生成器及 GitHub Pages 自动发布配置。
- 2026-12-07：源码推送 GitHub，完整译文导入飞书，启用 Pages 的 Actions 发布源。

## 待办/已知问题（最多 8 条）

- 在真实 Android 与 iPhone 上复核安装入口、触控、离线重开和英文发音；发音音色取决于系统。
- 既有 UI 模板 lint 错误未修复，与本应用主流程无关。
