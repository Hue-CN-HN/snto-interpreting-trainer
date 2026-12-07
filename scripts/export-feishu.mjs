import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import ts from 'typescript'

const sourceUrl = new URL('../src/data.ts', import.meta.url)
const source = readFileSync(sourceUrl, 'utf8')
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
})
const dataUrl = `data:text/javascript;base64,${Buffer.from(outputText).toString('base64')}`
const { sections, sentences, vocabulary } = await import(dataUrl)

const lines = [
  '# 现场口译训练｜英文翻译与维护记录',
  '',
  '> 本文档由 `npm run export:feishu` 从 `src/data.ts` 生成。请勿只在飞书中修改译文；先修改源码，再重新导出并同步，避免版本分叉。',
  '',
  '## 项目记录',
  '',
  '- 更新日期：2026-12-07',
  '- GitHub 仓库：https://github.com/Hue-CN-HN/snto-interpreting-trainer',
  '- 手机安装/访问链接：https://hue-cn-hn.github.io/snto-interpreting-trainer/',
  '- 内容规模：38 个句子，每句 3 个英文版本；40 个术语。',
  '- 英文版本顺序：较难（完整表达）→ 适中（现场推荐）→ 简易（应急开口）。',
  '- 数据与进度：练习进度和不熟标记仅保存在当前浏览器，不上传服务器。',
  '- 发音：调用设备浏览器的英文语音，声音与可用性取决于手机系统及浏览器。',
  '',
  '## 维护约定',
  '',
  '1. 译文唯一源码为 `src/data.ts`；保持句子 ID 稳定，避免影响已保存的练习进度。',
  '2. 修改译文后运行 `npm run export:feishu`，将新生成的 `docs/feishu-handoff.md` 重新导入飞书。',
  '3. 代码推送到 `main` 后由 GitHub Actions 自动发布；发布后检查手机安装、离线打开和发音。',
  '4. 不同 AI 的维护入口和大小限制见仓库根目录 `AGENTS.md`，完整聊天历史不放入交接文件。',
  '',
  '## 句子翻译',
  '',
]

for (const section of sections) {
  lines.push(`### ${section.name}`, '')
  for (const sentence of sentences.filter((item) => item.section === section.id)) {
    lines.push(`#### ${sentence.id}｜${sentence.zh}`, '')
    const labels = ['较难｜完整表达', '适中｜现场推荐', '简易｜应急开口']
    sentence.en.forEach((english, index) => lines.push(`${index + 1}. **${labels[index]}**：${english}`))
    lines.push('')
  }
}

lines.push('## 关键词汇', '')
const groups = [...new Set(vocabulary.map((item) => item.group))]
for (const group of groups) {
  lines.push(`### ${group}`, '', '| ID | 中文 | English |', '| --- | --- | --- |')
  for (const item of vocabulary.filter((entry) => entry.group === group)) {
    lines.push(`| ${item.id} | ${item.zh} | ${item.en} |`)
  }
  lines.push('')
}

lines.push(
  '## 简短变更记录',
  '',
  '> 飞书中只保留最近 5 条记录；新增第 6 条时删除最旧条，完整历史以 Git 提交为准。',
  '',
  '- 2026-12-07：初始化 PWA、38 个三版英文句子、40 个术语、AI 交接约束和自动发布配置。',
  '',
)

const outputUrl = new URL('../docs/feishu-handoff.md', import.meta.url)
mkdirSync(new URL('../docs/', import.meta.url), { recursive: true })
writeFileSync(outputUrl, `${lines.join('\n')}`, 'utf8')
console.log(`Generated docs/feishu-handoff.md from ${sentences.length} sentences and ${vocabulary.length} vocabulary items.`)
