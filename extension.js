const vscode = require("vscode");
const { execFile } = require("child_process");

function getBinaryPath() {
  const cfg = vscode.workspace.getConfiguration("chatMemory");
  return cfg.get("binaryPath", "chat-memory-mcp") || "chat-memory-mcp";
}

function runCli(args) {
  return new Promise((resolve, reject) => {
    execFile(getBinaryPath(), args, { maxBuffer: 4 * 1024 * 1024 }, (err, stdout, stderr) => {
      if (err) {
        reject(new Error(stderr || err.message));
        return;
      }
      resolve(stdout);
    });
  });
}

function activate(context) {
  const output = vscode.window.createOutputChannel("Chat Memory");

  const searchCmd = vscode.commands.registerCommand("chatMemory.search", async () => {
    const query = await vscode.window.showInputBox({
      prompt: "Search across Cursor, Antigravity, Codex & ChatGPT history (CN/EN)",
      placeHolder: "e.g. visual regression, SQLite FTS5, Compose..."
    });
    if (!query || !query.trim()) {
      return;
    }
    try {
      const stdout = await runCli(["search", query.trim(), "--limit", "15"]);
      output.clear();
      output.appendLine(`=== Chat Memory Search: ${query.trim()} ===\n`);
      output.appendLine(stdout);
      output.show(true);
    } catch (err) {
      vscode.window.showErrorMessage(
        `chat-memory-mcp failed: ${err.message}. Install from github.com/leotyndale/chat-memory-mcp/releases`
      );
    }
  });

  const syncCmd = vscode.commands.registerCommand("chatMemory.sync", async () => {
    try {
      const stdout = await vscode.window.withProgress(
        {
          location: vscode.ProgressLocation.Notification,
          title: "Syncing local AI chat history...",
          cancellable: false
        },
        () => runCli(["sync"])
      );
      vscode.window.showInformationMessage(stdout.trim() || "Chat Memory synced.");
    } catch (err) {
      vscode.window.showErrorMessage(`chat-memory-mcp sync failed: ${err.message}`);
    }
  });

  const copyMcpCmd = vscode.commands.registerCommand("chatMemory.copyMcpConfig", async () => {
    const snippet = JSON.stringify(
      {
        mcpServers: {
          "chat-memory": {
            command: getBinaryPath(),
            args: ["serve"]
          }
        }
      },
      null,
      2
    );
    await vscode.env.clipboard.writeText(snippet);
    vscode.window.showInformationMessage("Copied chat-memory MCP config JSON to clipboard.");
  });

  context.subscriptions.push(output, searchCmd, syncCmd, copyMcpCmd);
}

function deactivate() {}

module.exports = { activate, deactivate };
