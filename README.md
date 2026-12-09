# 银杏小径 · dsh-ginkgo-theme

DeepSeek Harness 的沉浸式银杏主题：银杏林横跨侧栏和会话区，暖金遮罩让正文与输入区保持清晰，深色外观自动换成深琥珀色遮罩，银杏叶作为可选动效缓慢飘落。

![深色外观下的银杏小径主题](assets/preview.png)

## 特性

- **全窗银杏林**：侧栏和会话区共用同一张背景，不留拼接缝。
- **暖金阅读遮罩**：正文区域上方覆盖低饱和暖金遮罩；输入区使用更实的暖黄表面，打字时对比度足够。
- **深色外观**：跟随 DSH 的深色主题切换为深琥珀遮罩，不覆盖 DSH 自带配色。
- **缓落银杏叶**：约每 9–12 秒出现一片，6.3–8 秒落地，落地后最多保留 10 片；窄会话区、后台页面以及系统开启「减少动态效果」时自动暂停。
- **按窗口保存外观**：主题与落叶各自独立开关，状态保存在 DSH 窗口的浏览器存储里。

## 安装

需要 DSH 0.2.2-rc.5 或更新版本。

从 Release 安装（推荐）：

```sh
dsh plugin --profile desktop add https://github.com/16bh/dsh-ginkgo-theme/releases/latest/download/dsh-ginkgo-theme.tgz
```

直接从仓库安装：

```sh
dsh plugin --profile desktop add github:16bh/dsh-ginkgo-theme
```

本地开发安装（在仓库根目录运行）：

```sh
dsh plugin --profile desktop add "link:$PWD"
```

安装后重新启动 DSH。

## 使用

打开「设置 → 通用 → 银杏小径」，可分别切换主题和落叶：

- **主题**：开启后整个窗口换成银杏林背景与暖金遮罩。
- **落叶**：在主题开启的前提下，叠加缓慢飘落的银杏叶。

两者互相独立，只想要静态背景时关闭落叶即可。

## 卸载

在「插件」页停用，或运行：

```sh
dsh plugin --profile desktop remove dsh-ginkgo-theme
```

## 实现说明

- 背景图与叶片由插件自身注册的 `/skin-assets/dsh-ginkgo-theme/*` 路由提供，不依赖外链和网络请求。
- 客户端部分通过 `window.__ModuleLoader__` 注入，只在生效时给 `body` 加 `data-dsh-ginkgo-theme`，卸载或关闭后立即恢复原生外观。
- 更多实现细节见 [docs/DETAIL.md](docs/DETAIL.md)。

## 许可

[MIT](LICENSE)
