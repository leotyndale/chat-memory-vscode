<p align="center">
  <a href="https://github.com/leotyndale/chat-memory-vscode/actions"><img src="https://img.shields.io/github/actions/workflow/status/leotyndale/chat-memory-vscode/release.yml?style=flat-square" alt="Release"></a>
  <img src="https://img.shields.io/badge/VS_Code_%7C_Cursor-1.85%2B-38BDF8?style=flat-square" alt="VS Code and Cursor">
  <img src="https://img.shields.io/badge/license-MIT-10B981?style=flat-square" alt="MIT License">
  <a href="README_CN.md"><img src="https://img.shields.io/badge/docs-中文文档-6366F1?style=flat-square" alt="中文文档"></a>
</p>

# Chat Memory (VS Code & Cursor Extension)

**Search and sync your Cursor, Antigravity, Codex, and ChatGPT history directly inside VS Code or Cursor.**

Powered by [`leotyndale/chat-memory-mcp`](https://github.com/leotyndale/chat-memory-mcp) (Rust + SQLite FTS5 + `jieba-rs` Chinese/English tokenization).

> **MIT Open-Source Core vs. Production & Enterprise Sanitization Kit**
> - **MIT Open-Source Core (This Extension)**: Local search, incremental sync, and `mcp.json` snippet generator—free forever.
> - **Production & Enterprise Sanitization Kit**: For teams requiring automated cross-IDE hot SQLite backups, 40+ deterministic secret/PII redaction rules before sharing logs, and a SAFE-MCP compliance audit checklist, see the [Local-First AI Coding Privacy & Sanitization Kit](https://tools.imuxuan.com/chat-memory/?utm_source=github&utm_medium=readme&utm_campaign=chat-memory-vscode).
> - **B2B 72h Async Architecture & SAFE-MCP Audit**: Need an independent written architecture review covering AI Coding secret-leak gates, on-device inference, or mobile/cross-platform bottlenecks (non-compete teams only)? See [me.imuxuan.com/audit](https://me.imuxuan.com/audit/).

---

## Commands

Open the Command Palette (`Cmd/Ctrl+Shift+P`):
- **`Chat Memory: Search AI History`** — Full-text BM25 search across all local AI chats (Chinese & English).
- **`Chat Memory: Sync Local AI Chats`** — Incrementally re-indexes local Cursor, Antigravity, and Codex transcripts.
- **`Chat Memory: Copy MCP Config JSON`** — Copies the ready-to-paste `mcp.json` snippet for Cursor / Antigravity / Claude.

## Prerequisite

Install the `chat-memory-mcp` CLI binary from [Releases](https://github.com/leotyndale/chat-memory-mcp/releases) and ensure it is on your `PATH` (or configure `chatMemory.binaryPath` in Settings).

## Ecosystem & Developer Tools

- [`leotyndale/chat-memory-mcp`](https://github.com/leotyndale/chat-memory-mcp) — Core Rust FTS5 + MCP server
- [Imuxuan DevTools (`tools.imuxuan.com`)](https://tools.imuxuan.com/) — Zero-upload [LLM VRAM Calculator](https://tools.imuxuan.com/vram-calculator/) & [AI Token Cost Calculator](https://tools.imuxuan.com/ai-token-calculator/)

## License

MIT © [leotyndale](https://github.com/leotyndale)
