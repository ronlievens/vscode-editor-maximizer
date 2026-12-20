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

export async function activate(context: vscode.ExtensionContext): Promise<void> {
  let savedVisibility: PanelVisibility | undefined;

  const restore = async (): Promise<void> => {
    if (!savedVisibility) {
      return;
    }

    const visibility = savedVisibility;
    if (visibility.left) {
      await vscode.commands.executeCommand("workbench.action.focusSideBar");
    }
    if (visibility.right) {
      await vscode.commands.executeCommand("workbench.action.focusAuxiliaryBar");
    }
    if (visibility.bottom) {
      await vscode.commands.executeCommand("workbench.action.terminal.focus");
    }

    savedVisibility = undefined;
    await vscode.commands.executeCommand(
      "setContext",
      "editorMaximizer.isHidden",
      false,
    );
  };

  for (const [command, visibility] of Object.entries(hideCommands)) {
    context.subscriptions.push(
      vscode.commands.registerCommand(command, async () => {
        if (savedVisibility) {
          await restore();
          return;
        }

        savedVisibility = visibility;
        await vscode.commands.executeCommand("workbench.action.closeSidebar");
        await vscode.commands.executeCommand(
          "workbench.action.closeAuxiliaryBar",
        );
        await vscode.commands.executeCommand("workbench.action.closePanel");
        await vscode.commands.executeCommand(
          "setContext",
          "editorMaximizer.isHidden",
          true,
        );
      }),
    );
  }

  context.subscriptions.push(
    vscode.commands.registerCommand("editorMaximizer.restore", restore),
  );
  await vscode.commands.executeCommand(
    "setContext",
    "editorMaximizer.isHidden",
    false,
  );
}

export function deactivate(): void {}
