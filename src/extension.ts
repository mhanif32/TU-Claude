import * as vscode from 'vscode';
import axios from 'axios';
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";

// Interface to match our Settings UI structure
interface AIProvider {
    name: string;
    url: string;
    model: string;
    apiKey: string;
}

export async function activate(context: vscode.ExtensionContext) {
    console.log('TU-Claude is now active!');

    // 1. Setup Status Bar Item (Shows active provider at the bottom)
    const statusBarItem = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Right, 100);
    updateStatusBar(statusBarItem);
    statusBarItem.show();

    // 2. Command: Run Orchestration
    let orchestrateCommand = vscode.commands.registerCommand('tu-claude.orchestrate', async () => {
        const settings = vscode.workspace.getConfiguration('tuClaude');
        const providers = settings.get<AIProvider[]>('providers') || [];
        const activeName = settings.get<string>('activeProvider');

        // Find the active provider from settings
        const activeProvider = providers.find(p => p.name === activeName) || providers[0];

        if (!activeProvider) {
            vscode.window.showErrorMessage("No AI providers found in settings.");
            return;
        }

        const userInput = await vscode.window.showInputBox({ 
            prompt: `TU-Claude [${activeProvider.name}]: Enter command...` 
        });

        if (userInput) {
            await vscode.window.withProgress({
                location: vscode.ProgressLocation.Notification,
                title: `TU-Claude is processing via ${activeProvider.name}...`,
                cancellable: false
            }, async () => {
                try {
                    // This logic handles Ollama-style APIs (Gemma 4)
                    const response = await axios.post(activeProvider.url, {
                        model: activeProvider.model,
                        prompt: userInput,
                        stream: false
                    }, {
                        headers: activeProvider.apiKey ? { 'Authorization': `Bearer ${activeProvider.apiKey}` } : {}
                    });

                    const reply = response.data.response || response.data.choices?.[0]?.message?.content;
                    vscode.window.showInformationMessage(`TU-Claude: ${reply}`);

                } catch (error: any) {
                    vscode.window.showErrorMessage(`Connection failed: ${error.message}`);
                }
            });
        }
    });

    // 3. Command: Switch Provider (QuickPick UI)
    let switchProviderCommand = vscode.commands.registerCommand('tu-claude.selectProvider', async () => {
        const settings = vscode.workspace.getConfiguration('tuClaude');
        const providers = settings.get<AIProvider[]>('providers') || [];
        
        const items = providers.map(p => p.name);
        const selection = await vscode.window.showQuickPick(items, { placeHolder: 'Select active AI Provider' });

        if (selection) {
            await settings.update('activeProvider', selection, vscode.ConfigurationTarget.Global);
            updateStatusBar(statusBarItem);
            vscode.window.showInformationMessage(`Active Provider: ${selection}`);
        }
    });

    context.subscriptions.push(orchestrateCommand, switchProviderCommand, statusBarItem);
}

// Helper to update the bottom Status Bar
function updateStatusBar(item: vscode.StatusBarItem) {
    const activeName = vscode.workspace.getConfiguration('tuClaude').get<string>('activeProvider');
    item.text = `$(hubot) TU-Claude: ${activeName}`;
    item.tooltip = "Click to change AI Provider";
    item.command = 'tu-claude.selectProvider';
}

export function deactivate() {}