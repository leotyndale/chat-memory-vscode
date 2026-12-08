<p align="center">
  <a href="README.md"><img src="https://img.shields.io/badge/docs-English-38BDF8?style=flat-square" alt="English README"></a>
  <img src="https://img.shields.io/badge/VS_Code_%7C_Cursor-1.85%2B-38BDF8?style=flat-square" alt="VS Code and Cursor">
  <img src="https://img.shields.io/badge/license-MIT-10B981?style=flat-square" alt="MIT License">
</p>

# Chat Memory（VS Code / Cursor 插件）

**直接在 VS Code 或 Cursor 编辑器内，中英文全文检索并同步你本机的 Cursor、Antigravity、Codex 与 ChatGPT 历史对话。**

底层由开源 Rust 引擎 [`leotyndale/chat-memory-mcp`](https://github.com/leotyndale/chat-memory-mcp)（SQLite FTS5 + `jieba-rs` 中文分词）驱动。

---

## 内置命令

按 `Cmd/Ctrl+Shift+P` 打开命令面板：
- **`Chat Memory: Search AI History`** — 一键全文检索跨平台历史对话。
- **`Chat Memory: Sync Local AI Chats`** — 增量同步本地各 AI 工具最新记录。
- **`Chat Memory: Copy MCP Config JSON`** — 一键复制 `mcp.json` 配置片段。

## 相关生态与在线工具

- [`leotyndale/chat-memory-mcp`](https://github.com/leotyndale/chat-memory-mcp) — 底层 Rust FTS5 + MCP 内核
- [Imuxuan DevTools（tools.imuxuan.com）](https://tools.imuxuan.com/) — 零上传 [大模型显存计算器](https://tools.imuxuan.com/vram-calculator/) 与 [AI Token 成本计算器](https://tools.imuxuan.com/ai-token-calculator/)

## 开源协议

MIT © [leotyndale](https://github.com/leotyndale)
