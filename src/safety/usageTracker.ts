import * as vscode from 'vscode';

export interface UsageStats {
  errorsWithNPC: number;
  errorsWithoutNPC: number;
  practiceModeActivations: number;
  totalSessionTime: number;
  lastPracticeModeDate?: string;
  installDate: string;
  consecutiveDaysWithoutPractice: number;
}

export class UsageTracker {
  private static readonly STORAGE_KEY = 'jester.stats';
  private stats: UsageStats;
  private sessionStartTime: number;

  constructor(private context: vscode.ExtensionContext) {
    this.sessionStartTime = Date.now();
    this.stats = this.loadStats();
  }

  private loadStats(): UsageStats {
    const stored = this.context.globalState.get<UsageStats>(UsageTracker.STORAGE_KEY);
    if (stored) {
      return stored;
    }

    return {
      errorsWithNPC: 0,
      errorsWithoutNPC: 0,
      practiceModeActivations: 0,
      totalSessionTime: 0,
      installDate: new Date().toISOString(),
      consecutiveDaysWithoutPractice: 0,
    };
  }

  private async saveStats() {
    await this.context.globalState.update(UsageTracker.STORAGE_KEY, this.stats);
  }

  async recordError(npcEnabled: boolean) {
    if (npcEnabled) {
      this.stats.errorsWithNPC++;
    } else {
      this.stats.errorsWithoutNPC++;
    }
    await this.saveStats();
  }

  async recordPracticeModeActivation() {
    this.stats.practiceModeActivations++;
    this.stats.lastPracticeModeDate = new Date().toISOString();
    this.stats.consecutiveDaysWithoutPractice = 0;
    await this.saveStats();
  }

  async updateSessionTime() {
    const sessionDuration = Date.now() - this.sessionStartTime;
    this.stats.totalSessionTime += sessionDuration;
    await this.saveStats();
  }

  async incrementDaysWithoutPractice() {
    this.stats.consecutiveDaysWithoutPractice++;
    await this.saveStats();
  }

  getStats(): UsageStats {
    return { ...this.stats };
  }

  shouldShowPracticeReminder(experienceLevel: 'junior' | 'mid' | 'senior'): boolean {
    const { errorsWithNPC, errorsWithoutNPC, consecutiveDaysWithoutPractice } = this.stats;
    const totalErrors = errorsWithNPC + errorsWithoutNPC;

    if (totalErrors < 10) return false;

    const practiceRatio = totalErrors > 0 ? errorsWithoutNPC / totalErrors : 0;

    const thresholds = {
      junior: { ratio: 0.3, days: 2 },
      mid: { ratio: 0.2, days: 5 },
      senior: { ratio: 0.1, days: 14 },
    };

    const threshold = thresholds[experienceLevel];

    return practiceRatio < threshold.ratio || consecutiveDaysWithoutPractice >= threshold.days;
  }

  getSummary(): string {
    const { errorsWithNPC, errorsWithoutNPC, practiceModeActivations, totalSessionTime } = this.stats;
    const total = errorsWithNPC + errorsWithoutNPC;
    const practicePercentage = total > 0 ? ((errorsWithoutNPC / total) * 100).toFixed(1) : '0';
    const hours = (totalSessionTime / (1000 * 60 * 60)).toFixed(1);

    return `
📊 Your Jester Stats:

🎭 Errors with NPC: ${errorsWithNPC}
🎓 Errors without NPC (practice): ${errorsWithoutNPC}
📈 Practice ratio: ${practicePercentage}% (Target: 20-30%)
⏱️ Total time: ${hours} hours
🏋️ Practice mode activations: ${practiceModeActivations}

${this.getEncouragementMessage(parseFloat(practicePercentage))}
    `.trim();
  }

  private getEncouragementMessage(practicePercentage: number): string {
    if (practicePercentage >= 30) {
      return '✅ Excellent! You\'re balancing fun and fundamentals perfectly!';
    } else if (practicePercentage >= 20) {
      return '👍 Good balance! Keep practicing occasionally.';
    } else if (practicePercentage >= 10) {
      return '⚠️ Consider enabling Practice Mode more often to sharpen your skills.';
    } else {
      return '⚠️ Warning: Low practice ratio! Toggle Practice Mode to build raw debugging skills.';
    }
  }
}