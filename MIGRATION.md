# SampleGuard 本地迁移记录

已将 Cowork 会话 outputs 的全部 12 个文件复制到本目录，逐个通过 SHA-256 一致性校验。原始文件保留在原位置。

## 接手

在终端执行：

```sh
cd /Users/zego/projects/sampleguard
/opt/homebrew/bin/claude
```

也可以双击 `start-claude.command`。Claude Code 会自动读取根目录的 `CLAUDE.md`，由它指向 `HANDOFF.md`。

需要开始开发时，可在 Claude Code 输入：

> 读 HANDOFF.md，然后开始 W1 开发：先搭项目骨架和 FastMoss 接入层，API key 稍后提供，先用 mock 数据把评分引擎和页面跑通。

## 文件与状态

- 原始交接：`HANDOFF.md`
- 原始落地页：`sampleguard/index.html`（项目根目录下保留此子目录）
- 其他 10 个原始文件：产品、可行性、竞品、内容及部署说明
- 原始文件来源、大小和哈希：`.migration/manifest.json`
- 本机 Claude Code：`/opt/homebrew/bin/claude`，迁移时版本为 2.1.228
- 本机 ego 命令和 Claude Code 的 ego-browser 技能均已确认存在

本次完成文件迁移和本地接手入口准备，未启动 W1 开发、对外发布或收费服务。现有 HTML 仍有 Formspree 占位配置，具体见原部署指南。
