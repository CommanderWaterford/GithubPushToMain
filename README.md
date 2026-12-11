# GithubPushToMain

A VS Code extension that adds a **Push to main** button to the status bar. Clicking it types `GIT PUSH TO MAIN` into the active terminal and presses Enter — handy when an AI coding assistant (such as Claude Code) runs in that terminal.

![The Push to main button in the VS Code status bar sending GIT PUSH TO MAIN to an AI assistant in the terminal](images/screenshot.png)

It is also available from the command palette as **Send GIT PUSH TO MAIN to terminal**. If no terminal is open, it shows a warning instead.

## Settings

| Setting | Default | What it does |
|---|---|---|
| `pushToMain.text` | `GIT PUSH TO MAIN` | The text sent to the terminal. Set it to `git push origin main` to run the git command directly in a plain shell. |
| `pushToMain.pressEnter` | `true` | Press Enter after the text. Turn off to only type it. |

## Install

Package it and install the `.vsix`:

```
npx @vscode/vsce package
```

Then in VS Code: Extensions → `…` → **Install from VSIX…**

## License

MIT, see [LICENSE](LICENSE).

---

Created by Chris Kerger
