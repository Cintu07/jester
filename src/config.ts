import * as vscode from 'vscode';
import { Persona, ExperienceLevel } from './types';

export interface ExtensionConfig {
  enabled: boolean;
  persona: Persona;
  roastLevel: number;
  showOriginalLog: boolean;
  showHints: boolean;
  practiceMode: boolean;
  showEducationReminders: boolean;
  trackUsageStats: boolean;
  experienceLevel: ExperienceLevel;
}

export class Config {
  private static readonly SECTION = 'jester';

  static get(): ExtensionConfig {
    const config = vscode.workspace.getConfiguration(this.SECTION);
    return {
      enabled: config.get<boolean>('enabled', true),
      persona: config.get<Persona>('persona', 'mentor'),
      roastLevel: config.get<number>('roastLevel', 1),
      showOriginalLog: config.get<boolean>('showOriginalLog', true),
      showHints: config.get<boolean>('showHints', true),
      practiceMode: config.get<boolean>('practiceMode', false),
      showEducationReminders: config.get<boolean>('showEducationReminders', true),
      trackUsageStats: config.get<boolean>('trackUsageStats', true),
      experienceLevel: config.get<ExperienceLevel>('experienceLevel', 'mid'),
    };
  }

  static set<K extends keyof ExtensionConfig>(
    key: K,
    value: ExtensionConfig[K]
  ): Thenable<void> {
    return vscode.workspace
      .getConfiguration(this.SECTION)
      .update(key, value, vscode.ConfigurationTarget.Global);
  }

  static isSafeForLearning(): boolean {
    const config = this.get();
    return config.showOriginalLog === true;
  }
}