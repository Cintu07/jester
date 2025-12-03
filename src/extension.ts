import * as vscode from 'vscode';
import { LogListener } from './logListener';
import { OutputRenderer } from './ui/outputRenderer';
import { StatusBarManager } from './ui/statusBar';
import { DiagnosticsDecorator } from './ui/decorations';
import { NotificationManager } from './ui/notifications';
import { UsageTracker } from './safety/usageTracker';
import { EducationReminder } from './safety/educationReminder';
import { Config } from './config';

let logListener: LogListener | undefined;
let outputRenderer: OutputRenderer | undefined;
let statusBar: StatusBarManager | undefined;
let diagnosticsDecorator: DiagnosticsDecorator | undefined;
let notificationManager: NotificationManager | undefined;
let usageTracker: UsageTracker | undefined;
let educationReminder: EducationReminder | undefined;

export function activate(context: vscode.ExtensionContext) {
  console.log('🎭 Jester is now active!');

  outputRenderer = new OutputRenderer();
  statusBar = new StatusBarManager();
  diagnosticsDecorator = new DiagnosticsDecorator();
  notificationManager = new NotificationManager();
  usageTracker = new UsageTracker(context);
  educationReminder = new EducationReminder(usageTracker, context);

  logListener = new LogListener(outputRenderer, diagnosticsDecorator, usageTracker);

  notificationManager.showWelcomeMessage(context);

  setTimeout(() => {
    notificationManager?.showRandomTip(context);
  }, 10 * 60 * 1000);

  registerCommands(context);

  context.subscriptions.push(
    vscode.workspace.onDidChangeConfiguration(async (e) => {
      if (e.affectsConfiguration('jester')) {
        await handleConfigChange();
      }
    })
  );

  const config = Config.get();
  statusBar.updateEnabled(config.enabled && !config.practiceMode);
  statusBar.updatePersona(config.persona);
  statusBar.updatePracticeMode(config.practiceMode);
  statusBar.show();

  logListener.start();

  context.subscriptions.push(
    { dispose: () => logListener?.stop() },
    { dispose: () => outputRenderer?.dispose() },
    { dispose: () => statusBar?.dispose() },
    { dispose: () => educationReminder?.dispose() },
    { dispose: async () => await usageTracker?.updateSessionTime() }
  );
}

function registerCommands(context: vscode.ExtensionContext) {
  context.subscriptions.push(
    vscode.commands.registerCommand('jester.toggle', async () => {
      const config = Config.get();
      await Config.set('enabled', !config.enabled);
      const newState = Config.get().enabled;
      statusBar?.updateEnabled(newState);
      vscode.window.showInformationMessage(
        `Jester ${newState ? '🎭 enabled' : '💤 disabled'}`
      );
    })
  );

  context.subscriptions.push(
    vscode.commands.registerCommand('jester.changePersona', async () => {
      const personas = ['gremlin', 'mentor', 'robot'] as const;
      const current = Config.get().persona;
      const items = personas.map((p) => ({
        label: p === current ? `$(check) ${p}` : p,
        description: getPersonaDescription(p),
        persona: p,
      }));

      const selected = await vscode.window.showQuickPick(items, {
        placeHolder: `Current: ${current}`,
      });

      if (selected) {
        await Config.set('persona', selected.persona);
        statusBar?.updatePersona(selected.persona);
        vscode.window.showInformationMessage(`NPC changed to: ${selected.persona}`);
      }
    })
  );

  context.subscriptions.push(
    vscode.commands.registerCommand('jester.viewStats', () => {
      const summary = usageTracker?.getSummary() || 'No stats available';
      const panel = vscode.window.createWebviewPanel(
        'jesterStats',
        'Jester Statistics',
        vscode.ViewColumn.One,
        {}
      );

      panel.webview.html = getStatsHTML(summary);
    })
  );

  context.subscriptions.push(
    vscode.commands.registerCommand('jester.togglePracticeMode', async () => {
      const config = Config.get();
      const newState = !config.practiceMode;
      await Config.set('practiceMode', newState);

      if (newState) {
        await usageTracker?.recordPracticeModeActivation();
        vscode.window.showInformationMessage(
          '🎓 Practice Mode enabled for 30 minutes. Read raw errors!'
        );

        setTimeout(async () => {
          const currentConfig = Config.get();
          if (currentConfig.practiceMode) {
            await Config.set('practiceMode', false);
            vscode.window.showInformationMessage(
              '🎭 Practice Mode ended. Great practice session!'
            );
          }
        }, 30 * 60 * 1000);
      } else {
        vscode.window.showInformationMessage('🎭 Practice Mode disabled');
      }

      statusBar?.updatePracticeMode(newState);
    })
  );

  context.subscriptions.push(
    vscode.commands.registerCommand('jester.showEducationTip', async () => {
      await educationReminder?.showReminder();
    })
  );
}

async function handleConfigChange() {
  const config = Config.get();

  if (!config.showOriginalLog) {
    const shouldDisable = await notificationManager?.warnAboutDisablingOriginalErrors();
    if (!shouldDisable) {
      await Config.set('showOriginalLog', true);
      return;
    }
  }

  statusBar?.updateEnabled(config.enabled && !config.practiceMode);
  statusBar?.updatePersona(config.persona);
  statusBar?.updatePracticeMode(config.practiceMode);
}

function getPersonaDescription(persona: 'gremlin' | 'mentor' | 'robot'): string {
  const descriptions = {
    gremlin: '👹 Chaotic roaster - maximum entertainment',
    mentor: '🧙 Wise guide - balanced humor + education',
    robot: '🤖 Deadpan analyst - clinical comedy',
  };
  return descriptions[persona];
}

function getStatsHTML(summary: string): string {
  return `
<!DOCTYPE html>
<html>
<head>
  <style>
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      padding: 30px;
      line-height: 1.8;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      min-height: 100vh;
    }
    .container {
      background: rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(10px);
      padding: 30px;
      border-radius: 15px;
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
    }
    h1 {
      font-size: 2em;
      margin-bottom: 20px;
      text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
    }
    pre {
      background: rgba(0, 0, 0, 0.3);
      padding: 20px;
      border-radius: 10px;
      border-left: 4px solid #ffd700;
      font-size: 1.1em;
      white-space: pre-wrap;
    }
    .tip {
      margin-top: 20px;
      padding: 15px;
      background: rgba(255, 215, 0, 0.2);
      border-radius: 8px;
      border-left: 3px solid #ffd700;
    }
  </style>
</head>
<body>
  <div class="container">
    <h1>📊 Your Jester Statistics</h1>
    <pre>${summary}</pre>
    <div class="tip">
      <strong>💡 Remember:</strong> Balance is key! Use NPC for fun, but practice reading raw errors regularly to stay sharp.
    </div>
  </div>
</body>
</html>
  `;
}

export function deactivate() {
  logListener?.stop();
  outputRenderer?.dispose();
  statusBar?.dispose();
  educationReminder?.dispose();
  usageTracker?.updateSessionTime();
}