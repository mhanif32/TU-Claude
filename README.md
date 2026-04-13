# TU-Claude

**TU-Claude** is an advanced AI Assistant designed specifically for .NET developers and systems administrators. It bridges the gap between high-performance local hardware (like the NVIDIA RTX 4080) and your development environment through the **Model Context Protocol (MCP)**.

![TU-Claude Icon](media/TU-Claude.png)

## Features

- 🤖 **Local AI Orchestration**: Connect directly to your local Ollama instance (e.g., Gemma 4:26b) for zero-latency, private AI assistance.
- 🌐 **Multi-API Support**: Seamlessly switch between local models, Google Gemini, OpenAI, and Qwen via a centralized configuration.
- 🛠️ **MCP Integration**: Ready for Model Context Protocol to perform local system tasks like managing IIS, SQL Server logs, and file orchestration.
- 📊 **Status Bar Integration**: Quickly identify which AI provider is active and switch models with a single click from the status bar.
- ⚡ **Portable Configuration**: Settings are managed through the VS Code UI, making the extension portable across different network environments.

## Extension Settings

This extension contributes the following settings through the Settings UI (`Ctrl+,`):

* `tuClaude.activeProvider`: Choose which AI service is currently active (e.g., "Ollama Local").
* `tuClaude.providers`: An array of AI providers. Each provider includes:
    * `name`: Unique name for the provider.
    * `url`: The API endpoint (e.g., `http://10.0.0.103:11444/api/generate`).
    * `model`: The specific model ID (e.g., `gemma4:26b`).
    * `apiKey`: Your secret key (leave blank for local Ollama).

## Commands

Access these via the Command Palette (`Ctrl+Shift+P`):

- **TU-Claude: Run Orchestration**: Send a command to the active AI provider.
- **TU-Claude: Switch AI Provider**: Quickly toggle between your configured APIs.

## Requirements

1. **Local API**: To use the default setup, ensure [Ollama](https://ollama.com/) is running on your host machine (or `10.0.0.103`) with the desired model pulled.
2. **Network**: Ensure your firewall allows traffic on port `11444` if using a remote local server.

## Installation

1. Download the `tu-claude-0.0.1.vsix` file.
2. Open VS Code.
3. Go to the Extensions view (`Ctrl+Shift+X`).
4. Click the **...** (Views and More Actions) in the top right.
5. Select **Install from VSIX...** and select the file.

## Release Notes

### 0.0.1
- Initial release.
- Added support for Ollama, Gemini, and OpenAI.
- Integrated Status Bar provider switching.
- Support for esbuild bundling.

---
**Developed by TechUnited** *Empowering .NET Development with Local AI.*