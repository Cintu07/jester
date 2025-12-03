import * as vscode from 'vscode';
import { ClassifiedLog } from '../classifier';
import { NPCResponse } from '../npcEngine';
import { ExtensionConfig } from '../config';

export class OutputRenderer {
  private outputChannel: vscode.OutputChannel;

  constructor() {
    this.outputChannel = vscode.window.createOutputChannel('Jester');
  }

  render(classified: ClassifiedLog, npcResponse: NPCResponse, config: ExtensionConfig) {
    const timestamp = new Date().toLocaleTimeString();
    const separator = '━'.repeat(60);

    this.outputChannel.appendLine('');
    this.outputChannel.appendLine(separator);
    this.outputChannel.appendLine(`[${timestamp}] ${this.getSeverityIcon(classified.severity)}`);

    this.outputChannel.appendLine('');
    this.outputChannel.appendLine(`${npcResponse.emoji} NPC Commentary:`);
    this.outputChannel.appendLine(`  ${npcResponse.commentary}`);

    if (config.showHints && npcResponse.hint) {
      this.outputChannel.appendLine('');
      this.outputChannel.appendLine(`💡 Hint:`);
      this.outputChannel.appendLine(`  ${npcResponse.hint}`);
    }

    if (config.showOriginalLog) {
      this.outputChannel.appendLine('');
      this.outputChannel.appendLine(`📋 ORIGINAL ERROR (Read this to learn!):`);
      this.outputChannel.appendLine(`  ${classified.originalMessage}`);

      if (classified.extractedDetails.file && classified.extractedDetails.line) {
        this.outputChannel.appendLine(
          `  at ${classified.extractedDetails.file}:${classified.extractedDetails.line}`
        );
      }
    }

    this.outputChannel.appendLine(separator);
    this.outputChannel.appendLine('');

    this.outputChannel.show(true);
  }

  renderRawError(classified: ClassifiedLog) {
    const timestamp = new Date().toLocaleTimeString();
    const separator = '━'.repeat(60);

    this.outputChannel.appendLine('');
    this.outputChannel.appendLine(separator);
    this.outputChannel.appendLine(`[${timestamp}] ${this.getSeverityIcon(classified.severity)}`);
    this.outputChannel.appendLine('');
    this.outputChannel.appendLine(`🎓 PRACTICE MODE - Raw Error:`);
    this.outputChannel.appendLine(`  ${classified.originalMessage}`);

    if (classified.extractedDetails.file && classified.extractedDetails.line) {
      this.outputChannel.appendLine(
        `  at ${classified.extractedDetails.file}:${classified.extractedDetails.line}`
      );
    }

    this.outputChannel.appendLine(separator);
    this.outputChannel.appendLine('');
    this.outputChannel.show(true);
  }

  private getSeverityIcon(severity: 'error' | 'warning' | 'info'): string {
    switch (severity) {
      case 'error':
        return '❌ ERROR';
      case 'warning':
        return '⚠️ WARNING';
      case 'info':
        return 'ℹ️ INFO';
    }
  }

  dispose() {
    this.outputChannel.dispose();
  }
}