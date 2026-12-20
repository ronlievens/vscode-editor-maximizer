# Editor Maximizer

Editor Maximizer maximizes the editor by hiding the left sidebar, right
sidebar, and bottom panel. It remembers which panels were open and restores
those panels when you activate it again.

![Editor Maximizer icon](assets/icon.png)

## Usage

Select the maximize icon in the editor title bar, or press
**Ctrl+Shift+F12** (**Cmd+Shift+F12** on macOS).

The icon changes based on the panels that are currently open:

- Hide all sidebars and the bottom panel
- Hide only the left sidebar
- Hide only the right sidebar
- Hide only the bottom panel
- Hide the left and right sidebars
- Hide the left sidebar and bottom panel
- Hide the right sidebar and bottom panel

The first activation hides the panels and remembers their visibility. The next
activation restores only the panels that were open before. The Activity Bar is
not changed.

## Requirements

- Visual Studio Code 1.85 or later
- Node.js and npm

## Build

Run these commands from the repository root:

```sh
npm ci
npm run vscode:prepublish
```

The prepublish script compiles the TypeScript extension to `out/`.

## Install locally

Package and install the VSIX:

```sh
npx @vscode/vsce package --out editor-maximizer.vsix
code --install-extension editor-maximizer.vsix --force
```

To install it in a named profile, add `--profile "Profile name"` to the
install command. If `code` is not available in your macOS terminal, run
**Shell Command: Install 'code' command in PATH** from VS Code's Command
Palette and restart the terminal. Alternatively, use **Extensions > Install
from VSIX...**.

Reload VS Code after installation.

## License

This project is distributed under the [MIT License](LICENSE).
