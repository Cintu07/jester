import * as vscode from 'vscode';
import { UsageTracker } from './usageTracker';
import { Config } from '../config';

export class EducationReminder {
  private reminderTimer?: NodeJS.Timeout;
  private lastReminderDate?: Date;

  constructor(
    private usageTracker: UsageTracker,
    private context: vscode.ExtensionContext
  ) {
    this.loadLastReminderDate();
    this.startReminderTimer();
  }

  private loadLastReminderDate() {
    const stored = this.context.globalState.get<string>('lastReminderDate');
    if (stored) {
      this.lastReminderDate = new Date(stored);
    }
  }

  private async saveLastReminderDate() {
    this.lastReminderDate = new Date();
    await this.context.globalState.update(
      'lastReminderDate',
      this.lastReminderDate.toISOString()
    );
  }

  private startReminderTimer() {
    this.reminderTimer = setInterval(() => {
      this.checkAndShowReminder();
    }, 60 * 60 * 1000);

    setTimeout(() => this.checkAndShowReminder(), 5000);
  }

  private async checkAndShowReminder() {
    const config = Config.get();

    if (!config.showEducationReminders) return;
    if (config.practiceMode) return;

    if (this.lastReminderDate) {
      const hoursSinceLastReminder =
        (Date.now() - this.lastReminderDate.getTime()) / (1000 * 60 * 60);

      const minHours = config.experienceLevel === 'junior' ? 24 : config.experienceLevel === 'mid' ? 72 : 168;

      if (hoursSinceLastReminder < minHours) return;
    }

    if (this.usageTracker.shouldShowPracticeReminder(config.experienceLevel)) {
      await this.showReminder();
    }
  }

  async showReminder() {
    const config = Config.get();
    const message = this.getReminderMessage(config.experienceLevel);

    const action = await vscode.window.showInformationMessage(
      message,
      'Enable Practice Mode (30 min)',
      'View Stats',
      'Remind Me Later',
      "Don't Show Again"
    );

    await this.saveLastReminderDate();

    switch (action) {
      case 'Enable Practice Mode (30 min)':
        await this.enablePracticeMode();
        break;
      case 'View Stats':
        await this.showStats();
        break;
      case "Don't Show Again":
        await Config.set('showEducationReminders', false);
        vscode.window.showInformationMessage(
          'Educational reminders disabled. Re-enable in settings.'
        );
        break;
    }
  }

  private getReminderMessage(experienceLevel: 'junior' | 'mid' | 'senior'): string {
    const messages = {
      junior: `🎓 Jester Tip: You've been using NPC mode a lot! 

Try Practice Mode to read raw errors and build your debugging fundamentals. You'll need these skills in interviews!`,

      mid: `💡 Jester Reminder: Keep your raw debugging skills sharp! 

Consider toggling Practice Mode occasionally. Balance is key!`,

      senior: `🎯 Jester: Friendly reminder to occasionally practice without NPC commentary. 

Even senior devs benefit from keeping skills sharp!`,
    };

    return messages[experienceLevel];
  }

  private async enablePracticeMode() {
    await Config.set('practiceMode', true);
    await this.usageTracker.recordPracticeModeActivation();

    vscode.window.showInformationMessage(
      '🎓 Practice Mode enabled for 30 minutes. NPC disabled - read raw errors!'
    );

    setTimeout(async () => {
      const currentConfig = Config.get();
      if (currentConfig.practiceMode) {
        await Config.set('practiceMode', false);
        vscode.window.showInformationMessage(
          '🎭 Practice Mode ended. Great job practicing!'
        );
      }
    }, 30 * 60 * 1000);
  }

  private async showStats() {
    const summary = this.usageTracker.getSummary();
    const panel = vscode.window.createWebviewPanel(
      'jesterStats',
      'Jester Statistics',
      vscode.ViewColumn.One,
      {}
    );

    panel.webview.html = this.getStatsHTML(summary);
  }

  private getStatsHTML(summary: string): string {
    return `
<!DOCTYPE html>
<html>
<head>
  <style>
    body {
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      padding: 20px;
      line-height: 1.6;
    }
    pre {
      background: #f4f4f4;
      padding: 15px;
      border-radius: 5px;
      border-left: 4px solid #667eea;
    }
    h1 { color: #667eea; }
  </style>
</head>
<body>
  <h1>📊 Your Jester Statistics</h1>
  <pre>${summary}</pre>
  <p><strong>Remember:</strong> Balance is key - use NPC for fun, but practice reading raw errors regularly!</p>
</body>
</html>
    `;
  }

  dispose() {
    if (this.reminderTimer) {
      clearInterval(this.reminderTimer);
    }
  }
}