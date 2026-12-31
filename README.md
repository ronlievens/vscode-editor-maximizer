# Editor Maximizer

Hide both side bars and the panel to give your editor more room. Toggle again to reopen the regions that were visible.

![Maximized editor with the Activity Bar and Status Bar still visible](images/screenshots/maximized.png)

## 1. Prerequisites & Installation

Requires VS Code 1.85.0 or later in the 1.x series (`^1.85.0`).

In the Extensions view, search the Marketplace for `@id:ronlievens.editor-maximizer` and select **Install**. To install version 1.0.1 from a local VSIX, run this in the directory containing the file.

```sh
code --install-extension editor-maximizer-1.0.1.vsix
```

## 2. Features & Usage

1. Open a file. Show the side bars and panel you want to return to.

   ![Workspace with both side bars and the panel open](images/screenshots/workspace.png)

2. Click **Editor Maximizer** in the editor title toolbar or press **Ctrl+Shift+F12** (**Cmd+Shift+F12** on macOS). Both side bars and the panel close. The Activity Bar and Status Bar stay as they were.
3. Use the same button or shortcut to restore the saved layout. For example, if only Explorer and the panel were open, the secondary side bar stays closed. The panel reopens with **Terminal** focused, even if you were viewing Problems or Output.

The button uses the same icon in both states. The extension adds no Status Bar indicator, picker, notification, or configuration settings.

## 3. Commands & Keybindings

VS Code selects the command from the current layout. All entries use the **Editor Maximizer** title and are hidden from the Command Palette. Left and right refer to the primary and secondary side bars respectively, even if you move them.

| Command | ID | Shortcut | Description |
| --- | --- | --- | --- |
| Editor Maximizer | `editorMaximizer.hide.none` | `ctrl+shift+f12` / macOS `cmd+shift+f12` | Save an empty layout. |
| Editor Maximizer | `editorMaximizer.hide.left` | `ctrl+shift+f12` / macOS `cmd+shift+f12` | Hide primary side bar. |
| Editor Maximizer | `editorMaximizer.hide.right` | `ctrl+shift+f12` / macOS `cmd+shift+f12` | Hide secondary side bar. |
| Editor Maximizer | `editorMaximizer.hide.bottom` | `ctrl+shift+f12` / macOS `cmd+shift+f12` | Hide primary side bar + secondary side bar. |
| Editor Maximizer | `editorMaximizer.hide.leftRight` | `ctrl+shift+f12` / macOS `cmd+shift+f12` | Hide panel. |
| Editor Maximizer | `editorMaximizer.hide.leftBottom` | `ctrl+shift+f12` / macOS `cmd+shift+f12` | Hide primary side bar + panel. |
| Editor Maximizer | `editorMaximizer.hide.rightBottom` | `ctrl+shift+f12` / macOS `cmd+shift+f12` | Hide secondary side bar + panel. |
| Editor Maximizer | `editorMaximizer.hide.all` | `ctrl+shift+f12` / macOS `cmd+shift+f12` | Hide primary side bar + secondary side bar + panel. |
| Editor Maximizer | `editorMaximizer.restore` | `ctrl+shift+f12` / macOS `cmd+shift+f12` | Restore saved regions. |

## 4. Troubleshooting & Diagnostics

- **Nothing changed.** If all three regions were already closed, the first toggle saves an empty layout. The second clears it without opening anything.
- **The layout changed while maximized.** Restore only focuses saved regions. It leaves any other regions you opened manually visible.
- **The previous layout is gone.** Reloading the window clears the in-memory snapshot. Reopen the desired regions manually before toggling again. The extension has no diagnostic log.

## 5. Building from Source

From the repository root with Node.js and npm installed, run the following commands.

```sh
npm ci
npm run compile
npx @vscode/vsce package
```

`npm run compile` runs `tsc -p .`. Packaging automatically runs `npm run vscode:prepublish`, which calls `npm run compile` again and precedes creation of `editor-maximizer-1.0.1.vsix`.
