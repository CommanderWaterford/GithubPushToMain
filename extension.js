const vscode = require('vscode');

function activate(context) {
  const send = vscode.commands.registerCommand('pushToMain.send', () => {
    const terminal = vscode.window.activeTerminal;
    if (!terminal) {
      vscode.window.showWarningMessage('No terminal open.');
      return;
    }
    const cfg = vscode.workspace.getConfiguration('pushToMain');
    terminal.show(true);
    terminal.sendText(cfg.get('text'), cfg.get('pressEnter'));
  });

  const button = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Left, 100);
  button.text = '$(cloud-upload) Push to main';
  button.tooltip = 'Send "GIT PUSH TO MAIN" to the active terminal';
  button.command = 'pushToMain.send';
  button.show();

  context.subscriptions.push(send, button);
}

function deactivate() {}

module.exports = { activate, deactivate };
