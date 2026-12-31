import * as vscode from "vscode";

interface PanelVisibility {
  left: boolean;
  right: boolean;
  bottom: boolean;
}

const hideCommands: Record<string, PanelVisibility> = {
  "editorMaximizer.hide.none": { left: false, right: false, bottom: false },
  "editorMaximizer.hide.left": { left: true, right: false, bottom: false },
  "editorMaximizer.hide.right": { left: false, right: true, bottom: false },
  "editorMaximizer.hide.bottom": { left: false, right: false, bottom: true },
  "editorMaximizer.hide.leftRight": { left: true, right: true, bottom: false },
  "editorMaximizer.hide.leftBottom": { left: true, right: false, bottom: true },
  "editorMaximizer.hide.rightBottom": { left: false, right: true, bottom: true },
  "editorMaximizer.hide.all": { left: true, right: true, bottom: true },
};

let registrations: vscode.Disposable[] = [];

export function activate(context: vscode.ExtensionContext): void {
  let savedVisibility: PanelVisibility | undefined;
  let busy = false;

  async function toggle(visibility?: PanelVisibility): Promise<void> {
    if (busy || (!savedVisibility && !visibility)) {
      return;
    }

    busy = true;
    try {
      if (savedVisibility) {
        if (savedVisibility.left) {
          await vscode.commands.executeCommand("workbench.action.focusSideBar");
        }
        if (savedVisibility.right) {
          await vscode.commands.executeCommand("workbench.action.focusAuxiliaryBar");
        }
        if (savedVisibility.bottom) {
          await vscode.commands.executeCommand("workbench.action.terminal.focus");
        }
        await vscode.commands.executeCommand("setContext", "editorMaximizer.isHidden", false);
        savedVisibility = undefined;
      } else if (visibility) {
        // Keep the original snapshot available even if a close fails midway.
        savedVisibility = visibility;
        await vscode.commands.executeCommand("workbench.action.closeSidebar");
        await vscode.commands.executeCommand("workbench.action.closeAuxiliaryBar");
        await vscode.commands.executeCommand("workbench.action.closePanel");
        await vscode.commands.executeCommand("setContext", "editorMaximizer.isHidden", true);
      }
    } finally {
      busy = false;
    }
  }

  for (const [command, visibility] of Object.entries(hideCommands)) {
    registrations.push(vscode.commands.registerCommand(command, () => toggle(visibility)));
  }
  registrations.push(vscode.commands.registerCommand("editorMaximizer.restore", () => toggle()));
  context.subscriptions.push(...registrations);
}

export function deactivate(): void {
  for (const registration of registrations.splice(0)) {
    registration.dispose();
  }
}
