import * as vscode from 'vscode';

export class NotificationManager {
  async showWelcomeMessage(context: vscode.ExtensionContext) {
    const hasSeenWelcome = context.globalState.get<boolean>('hasSeenWelcome');

    if (!hasSeenWelcome) {
      const action = await vscode.window.showInformationMessage(
        `🎭 Welcome to Jester!

This extension adds NPC commentary to errors for entertainment.

⚠️ IMPORTANT: Original errors are ALWAYS shown. This tool is for fun, not to replace learning debugging fundamentals.`,
        'Set Experience Level',
        'Got It!'
      );

      if (action === 'Set Experience Level') {
        await vscode.commands.executeCommand('workbench.action.openSettings', 'jester.experienceLevel');
      }

      await context.globalState.update('hasSeenWelcome', true);
    }
  }

  async warnAboutDisablingOriginalErrors(): Promise<boolean> {
    const action = await vscode.window.showWarningMessage(
      `⚠️ Warning: Disabling original error messages is NOT recommended!

You will only see NPC commentary without technical details. This can hurt your learning and debugging skills.

Are you sure you want to disable original error display?`,
      { modal: true },
      'Keep Enabled (Recommended)',
      'Disable Anyway'
    );

    return action === 'Disable Anyway';
  }

  async showRandomTip(context: vscode.ExtensionContext) {
    const tips = [
      '💡 Tip: Try changing personas with Ctrl+Shift+P → "Jester: Change NPC Persona"',
      '🎓 Tip: Enable Practice Mode occasionally to sharpen your raw debugging skills',
      '🔥 Tip: Increase roast level in settings for more savage commentary',
      '📊 Tip: Check your usage stats with "Jester: View Usage Statistics" command',
      '🎯 Tip: The mentor persona gives the most educational hints',
      '⚡ Tip: Toggle the extension on/off with the status bar icon',
    ];

    const lastTipDate = context.globalState.get<string>('lastTipDate');
    const now = new Date();

    if (lastTipDate) {
      const daysSinceLastTip = (now.getTime() - new Date(lastTipDate).getTime()) / (1000 * 60 * 60 * 24);
      if (daysSinceLastTip < 3) return;
    }

    const randomTip = tips[Math.floor(Math.random() * tips.length)];
    vscode.window.showInformationMessage(randomTip);

    await context.globalState.update('lastTipDate', now.toISOString());
  }
}