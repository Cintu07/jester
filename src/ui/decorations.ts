import * as vscode from 'vscode';
import { NPCResponse } from '../npcEngine';

export class DiagnosticsDecorator {
  private decorationsByUri: Map<string, vscode.TextEditorDecorationType[]> = new Map();

  addDecoration(uri: vscode.Uri, diagnostic: vscode.Diagnostic, npcResponse: NPCResponse) {
    const editor = vscode.window.visibleTextEditors.find(
      (e) => e.document.uri.toString() === uri.toString()
    );

    if (!editor) return;

    const decorationType = vscode.window.createTextEditorDecorationType({
      after: {
        contentText: ` ${npcResponse.emoji}`,
        color: new vscode.ThemeColor('editorInfo.foreground'),
      },
    });

    const range = diagnostic.range;
    const hoverMessage = new vscode.MarkdownString();
    hoverMessage.appendMarkdown(`### ${npcResponse.emoji} NPC Commentary\n\n`);
    hoverMessage.appendMarkdown(`${npcResponse.commentary}\n\n`);
    
    if (npcResponse.hint) {
      hoverMessage.appendMarkdown(`**💡 Hint:** ${npcResponse.hint}\n\n`);
    }
    
    hoverMessage.appendMarkdown(`---\n\n`);
    hoverMessage.appendMarkdown(`**Original Error:**\n\n${diagnostic.message}`);

    editor.setDecorations(decorationType, [
      {
        range,
        hoverMessage,
      },
    ]);

    const uriString = uri.toString();
    if (!this.decorationsByUri.has(uriString)) {
      this.decorationsByUri.set(uriString, []);
    }
    this.decorationsByUri.get(uriString)?.push(decorationType);

    setTimeout(() => {
      decorationType.dispose();
      const decorations = this.decorationsByUri.get(uriString);
      if (decorations) {
        const index = decorations.indexOf(decorationType);
        if (index > -1) {
          decorations.splice(index, 1);
        }
      }
    }, 10000);
  }

  clearDecorations(uri: vscode.Uri) {
    const uriString = uri.toString();
    const decorations = this.decorationsByUri.get(uriString);
    if (decorations) {
      decorations.forEach((d) => d.dispose());
      this.decorationsByUri.delete(uriString);
    }
  }

  dispose() {
    this.decorationsByUri.forEach((decorations) => {
      decorations.forEach((d) => d.dispose());
    });
    this.decorationsByUri.clear();
  }
}