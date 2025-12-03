import * as vscode from 'vscode';
import { Classifier } from './classifier';
import { NPCEngine } from './npcEngine';
import { Config } from './config';
import { OutputRenderer } from './ui/outputRenderer';
import { DiagnosticsDecorator } from './ui/decorations';
import { UsageTracker } from './safety/usageTracker';

export class LogListener {
  private classifier: Classifier;
  private npcEngine: NPCEngine;
  private diagnosticsListener?: vscode.Disposable;
  private debugListener?: vscode.Disposable;

  constructor(
    private outputRenderer: OutputRenderer,
    private diagnosticsDecorator: DiagnosticsDecorator,
    private usageTracker: UsageTracker
  ) {
    this.classifier = new Classifier();
    this.npcEngine = new NPCEngine();
  }

  start() {
    this.diagnosticsListener = vscode.languages.onDidChangeDiagnostics((event) => {
      const config = Config.get();
      
      event.uris.forEach((uri) => {
        const diagnostics = vscode.languages.getDiagnostics(uri);
        diagnostics.forEach((diagnostic) => {
          this.handleDiagnostic(diagnostic, uri, config);
        });
      });
    });

    this.debugListener = vscode.debug.onDidReceiveDebugSessionCustomEvent((event) => {
      const config = Config.get();

      if (event.event === 'output') {
        this.handleDebugOutput(event.body, config);
      }
    });
  }

  stop() {
    this.diagnosticsListener?.dispose();
    this.debugListener?.dispose();
  }

  private async handleDiagnostic(
    diagnostic: vscode.Diagnostic,
    uri: vscode.Uri,
    config: ReturnType<typeof Config.get>
  ) {
    const severity = this.mapDiagnosticSeverity(diagnostic.severity);
    const message = diagnostic.message;

    const classified = this.classifier.classify(message, severity);

    classified.extractedDetails.file = uri.fsPath;
    classified.extractedDetails.line = diagnostic.range.start.line + 1;

    const npcActive = config.enabled && !config.practiceMode;
    if (config.trackUsageStats) {
      await this.usageTracker.recordError(npcActive);
    }

    if (!config.enabled || config.practiceMode) {
      this.outputRenderer.renderRawError(classified);
      return;
    }

    const npcResponse = this.npcEngine.generateResponse(
      classified,
      config.persona,
      config.roastLevel
    );

    this.outputRenderer.render(classified, npcResponse, config);

    this.diagnosticsDecorator.addDecoration(uri, diagnostic, npcResponse);
  }

  private async handleDebugOutput(
    body: any,
    config: ReturnType<typeof Config.get>
  ) {
    if (!body || typeof body.output !== 'string') return;

    const output = body.output;
    const severity = this.inferSeverityFromOutput(output);

    const classified = this.classifier.classify(output, severity);

    const npcActive = config.enabled && !config.practiceMode;
    if (config.trackUsageStats) {
      await this.usageTracker.recordError(npcActive);
    }

    if (!config.enabled || config.practiceMode) {
      this.outputRenderer.renderRawError(classified);
      return;
    }

    const npcResponse = this.npcEngine.generateResponse(
      classified,
      config.persona,
      config.roastLevel
    );

    this.outputRenderer.render(classified, npcResponse, config);
  }

  private mapDiagnosticSeverity(
    severity: vscode.DiagnosticSeverity
  ): 'error' | 'warning' | 'info' {
    switch (severity) {
      case vscode.DiagnosticSeverity.Error:
        return 'error';
      case vscode.DiagnosticSeverity.Warning:
        return 'warning';
      default:
        return 'info';
    }
  }

  private inferSeverityFromOutput(output: string): 'error' | 'warning' | 'info' {
    const lower = output.toLowerCase();
    if (lower.includes('error') || lower.includes('exception')) {
      return 'error';
    }
    if (lower.includes('warn')) {
      return 'warning';
    }
    return 'info';
  }
}