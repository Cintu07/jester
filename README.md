# 🎭 Jester

NPC commentary for your debugging errors - because stack traces should be entertaining!

Jester transforms boring error messages into entertaining NPC commentary while ALWAYS showing original errors. Choose your companion: a chaotic gremlin, a wise mentor, or a deadpan robot.

## ⚠️ Critical Philosophy

This extension is entertainment-first, education-second.

### ✅ What Jester Does:

- Adds humorous NPC commentary to errors
- Always shows the original error message (by default)
- Provides debugging hints based on error type
- Tracks your usage to ensure healthy habits

### ❌ What Jester Does NOT Do:

- Replace learning debugging fundamentals
- Hide technical error details (unless you explicitly disable them)
- Make you a worse developer (if used responsibly)

## ✨ Features

### 🎭 Three Unique Personas

- **👹 Gremlin**: Chaotic, roasting, maximum entertainment
- **🧙 Mentor**: Wise, slightly sarcastic, educational
- **🤖 Robot**: Deadpan, clinical, robotic humor

### 📊 Smart Error Classification

Detects and categorizes:

- Null/undefined errors
- Type errors, Reference errors, Syntax errors
- HTTP errors (4xx/5xx)
- Promise rejections, Timeouts, Network issues

### 🎓 Practice Mode

- Disables NPC for 30 minutes
- Forces you to read raw errors
- Builds debugging fundamentals
- **Recommended**: Use this occasionally!

### 📈 Usage Statistics

- Tracks errors with/without NPC
- Shows practice ratio (target: 20-30%)
- Encourages healthy balance
- All data stored locally (never sent to servers)

### 🔔 Educational Reminders

Periodic warnings based on experience level:

- **Junior**: More frequent reminders
- **Mid**: Occasional reminders
- **Senior**: Minimal reminders

## 🚀 Installation

### From Source

```bash
# Clone the repository
git clone https://github.com/yourusername/jester.git
cd jester

# Install dependencies
npm install

# Compile TypeScript
npm run compile

# Test in VS Code (Press F5)
# Or package for distribution
npm run package
code --install-extension jester-1.0.0.vsix
```

### From VS Code Marketplace (Coming Soon)

1. Open VS Code
2. Go to Extensions (Ctrl+Shift+X)
3. Search for "Jester"
4. Click Install

## 📖 Usage

### Commands

| Command                             | Description                          |
| ----------------------------------- | ------------------------------------ |
| `Jester: Toggle On/Off`             | Enable/disable NPC commentary        |
| `Jester: Change NPC Persona`        | Switch between gremlin/mentor/robot  |
| `Jester: Toggle Practice Mode`      | Enable 30-min practice mode (no NPC) |
| `Jester: View Usage Statistics`     | See your debugging stats             |
| `Jester: Show Educational Reminder` | Force show practice reminder         |

### Quick Access

- **Status Bar**: Click to change persona or toggle practice mode
- **Command Palette**: `Ctrl+Shift+P` → type "Jester"

## ⚙️ Configuration

### Settings

```json
{
  "jester.enabled": true,
  "jester.persona": "mentor",
  "jester.roastLevel": 1,
  "jester.showOriginalLog": true,
  "jester.showHints": true,
  "jester.practiceMode": false,
  "jester.showEducationReminders": true,
  "jester.trackUsageStats": true,
  "jester.experienceLevel": "mid"
}
```

### Key Settings Explained

- `showOriginalLog` (default: true): **ALWAYS KEEP THIS TRUE**
  - Disabling hides technical details - BAD for learning!
- `roastLevel` (0-3): How spicy should the roasts be?
  - 0 = Polite and helpful
  - 1 = Mild humor (default)
  - 2 = Spicy commentary
  - 3 = Maximum roast 🔥
- `experienceLevel`: Adjusts reminder frequency
  - junior = Reminders every 2 days
  - mid = Every 5 days (default)
  - senior = Every 2 weeks
- `practiceMode`: Temporarily disables NPC (auto-expires after 30 min)

## 🎯 Best Practices

### ✅ Good Use Cases

- Senior developers who know their shit and need comic relief
- Friday afternoon debugging when morale is low
- Streaming/pair programming for entertainment value
- After you've already debugged the same error 10 times

### ⚠️ When to Disable Jester

- Job interviews - Show raw debugging skills
- Production debugging - Clarity over comedy
- Learning new frameworks - Focus on fundamentals first
- High-pressure situations - Don't add cognitive load

### 🎓 For Junior Developers

**PLEASE READ THIS:**

Jester is a morale tool, not a learning tool. You should:

1. Always read the original error (shown by default)
2. Learn technical terminology - the commentary includes real error types
3. Practice without Jester using Practice Mode
4. Don't become dependent - you won't have this in interviews

Think of it like syntax highlighting: Makes coding more pleasant, but doesn't teach you the language.

## 🏗️ Architecture

```
src/
├── extension.ts              # Main activation & commands
├── config.ts                 # Configuration management
├── classifier.ts             # Error classification logic
├── npcEngine.ts              # NPC response generation
├── logListener.ts            # Listen to diagnostics & debug output
├── personas/
│   ├── types.ts              # Persona type definitions
│   ├── gremlin.ts            # Gremlin persona (60+ messages)
│   ├── mentor.ts             # Mentor persona (40+ messages)
│   ├── robot.ts              # Robot persona (45+ messages)
│   └── index.ts              # Exports
├── safety/
│   ├── usageTracker.ts       # Track usage patterns locally
│   └── educationReminder.ts  # Periodic educational warnings
└── ui/
    ├── outputRenderer.ts     # Output channel rendering
    ├── statusBar.ts          # Status bar management
    ├── decorations.ts        # Inline editor decorations
    └── notifications.ts      # Welcome & warning messages
```

## 🔒 Privacy & Security

- ✅ **100% Local**: All processing happens in-memory
- ✅ **No External API Calls**: No data sent to servers
- ✅ **No Telemetry**: We don't track anything
- ✅ **No Disk Writes**: Logs stay in VS Code only
- ✅ **Open Source**: Audit the code yourself

Stats are stored using VS Code's `globalState` API (local only).

## 🤝 Contributing

Contributions welcome! Ideas:

- Add new personas (pirate? drill sergeant? Shakespearean actor?)
- Improve error classification (Python, Go, Rust support?)
- Better hints based on error patterns
- Customizable message templates
- Integration with other debugging tools

### Development Setup

```bash
git clone https://github.com/yourusername/jester.git
cd jester
npm install
npm run watch  # Compile on file changes
# Press F5 to launch Extension Development Host
```

## 📝 License

MIT License - See LICENSE file for details

## 🙏 Acknowledgments

Built with ❤️ for developers who take debugging seriously... but not too seriously.

Special thanks to:

- The frustrated developers who inspired this
- Everyone who's ever said "I need a drink" after a null pointer exception
- The VS Code extension API team

## 📞 Support

- Issues: GitHub Issues
- Discussions: GitHub Discussions
- Twitter: @yourhandle

Remember: Original errors are always shown. The Jester is your companion, not your replacement. Happy debugging! 🎭
