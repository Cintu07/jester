import * as vscode from 'vscode';
import { Persona } from '../types';

export class StatusBarManager {
  private statusBarItem: vscode.StatusBarItem;
  private currentPersona: Persona = 'mentor';
  private enabled: boolean = true;
  private practiceMode: boolean = false;

  constructor() {
    this.statusBarItem = vscode.window.createStatusBarItem(
      vscode.StatusBarAlignment.Right,
      100
    );
    this.statusBarItem.command = 'jester.changePersona';
    this.updateDisplay();
  }

  updatePersona(persona: Persona) {
    this.currentPersona = persona;
    this.updateDisplay();
  }

  updateEnabled(enabled: boolean) {
    this.enabled = enabled;
    this.updateDisplay();
  }

  updatePracticeMode(practiceMode: boolean) {
    this.practiceMode = practiceMode;
    this.updateDisplay();
  }

  show() {
    this.statusBarItem.show();
  }

  hide() {
    this.statusBarItem.hide();
  }

  dispose() {
    this.statusBarItem.dispose();
  }

  private updateDisplay() {
    if (this.practiceMode) {
      this.statusBarItem.text = '🎓 PRACTICE MODE (No NPC)';
      this.statusBarItem.tooltip = 'Practice Mode active - NPC disabled for skill building\nClick to disable practice mode';
      this.statusBarItem.backgroundColor = new vscode.ThemeColor('statusBarItem.warningBackground');
      this.statusBarItem.command = 'jester.togglePracticeMode';
      return;
    }

    this.statusBarItem.backgroundColor = undefined;
    this.statusBarItem.command = 'jester.changePersona';

    const personaEmoji = this.getPersonaEmoji(this.currentPersona);
    const statusIcon = this.enabled ? '🎭' : '💤';
    const statusText = this.enabled ? 'ON' : 'OFF';

    this.statusBarItem.text = `${statusIcon} Jester: ${personaEmoji} ${this.currentPersona} (${statusText})`;
    this.statusBarItem.tooltip = this.enabled
      ? `Jester active with ${this.currentPersona} persona\nClick to change persona`
      : 'Jester disabled\nClick to change settings';
  }

  private getPersonaEmoji(persona: Persona): string {
    switch (persona) {
      case 'gremlin':
        return '👹';
      case 'mentor':
        return '🧙';
      case 'robot':
        return '🤖';
      default:
        return '🎭';
    }
  }
}