# 现场口译训练

铝模参观现场的中文到英文练习 PWA，包含 38 个三版英文句子和 40 个术语。无需后端，练习进度与不熟标记仅保存在当前浏览器。

- 手机访问/安装：https://hue-cn-hn.github.io/snto-interpreting-trainer/
- 飞书翻译与维护记录：https://my.feishu.cn/wiki/CnzrwNZU8iALe2kzELscwnQdnpc

## 本地开发

要求 Node.js 20+。

```bash
npm ci
npm run dev
```

开发服务器默认位于 `http://localhost:3000`。

## 检查与构建

```bash
npm run check:handoff
npm run build
npm run lint
npm run preview
```

`npm run build` 会生成带离线缓存和安装清单的 `dist/`。当前 `npm run lint` 仍会报告 `src/components/ui/` 模板组件中的 8 个既有错误，应用主流程文件没有报错。

## 英文内容与飞书

英文内容的唯一源码是 `src/data.ts`。修改后运行：

```bash
npm run export:feishu
```

该命令生成 `docs/feishu-handoff.md`，包含全部句子译文、术语表和简短维护记录，可导入飞书。不要只在飞书中修改译文。

## 手机安装

用手机浏览器打开：**https://hue-cn-hn.github.io/snto-interpreting-trainer/**

- Android / Chrome：浏览器菜单 → **安装应用**或**添加到主屏幕**。
- iPhone / Safari：**分享** → **添加到主屏幕**。

首次打开需要联网；资源缓存完成后可离线重开。英文发音使用系统语音，音色和可用性取决于设备。

## 发布与 AI 交接

推送到 `main` 后，`.github/workflows/deploy.yml` 自动构建并部署 GitHub Pages。不同 AI 维护前必须阅读根目录 `AGENTS.md`；该文件由构建脚本限制为 16 KiB、220 行，禁止无限追加历史。
