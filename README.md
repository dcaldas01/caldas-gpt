# Caldas GPT

[**Download for Windows x64**](https://github.com/dcaldas01/caldas-gpt/releases/latest) · [**Português**](README.pt.md)

Chat with models from Codex, Claude Code and Google Antigravity in one Windows app. Choose English or Portuguese, search your local chat history and check the usage limits each service reports.

![Caldas GPT home screen in English](docs/en.png)

## Get started

1. Download the Windows ZIP from [Releases](https://github.com/dcaldas01/caldas-gpt/releases/latest). Extract it and open `Caldas GPT.exe`.
2. Choose your language and display name. You can change both in **Settings**.
3. Open **Settings → Connections** and sign in through the official tool you want to use. You only need the tools for your chosen services.
4. Click the model name at the top to choose a service and model. Select **Remaining usage** to see available quotas and reset times.

The app requires the [.NET 8 Desktop Runtime for Windows x64](https://dotnet.microsoft.com/en-us/download/dotnet/8.0) and [Microsoft Edge WebView2 Runtime](https://developer.microsoft.com/en-us/microsoft-edge/webview2/). The executable is unsigned.

| Service | Local tool | Verification |
| --- | --- | --- |
| Codex | [ChatGPT for Windows](https://chatgpt.com/download/) with Codex | Tested with a live account |
| Claude | [Claude Code](https://code.claude.com/docs/en/setup) for Windows | Tested with simulated responses |
| Gemini | [Antigravity CLI](https://antigravity.google/docs/install/?tab=cli) with Google sign-in | Tested with simulated responses |

Availability depends on your account and the installed CLI version. The Gemini tab shows [Antigravity quotas](https://antigravity.google/docs/cli/commands/usage/). The GPT-6.4 Astra entry uses the same GPT-6.3 Astra backend as the GPT-6.3 Astra entry.

## Apps and tools

Choose Codex, Claude or Gemini. In **Tools**, enable only what you need for this conversation. Claude and Gemini can use local tools even when Codex is not installed.

- Choose a folder and ask “List the files here and summarize notes.txt”. You can also create new TXT, MD and CSV files.
- Select a Windows application window to read text, press buttons and fill supported fields. The built-in browser opens HTTPS pages in its own window.
- In **Apps**, search for a service and choose **Connect**. Authorize access in ChatGPT, return to Caldas GPT, refresh the list and choose **Use**. For an existing connection, just choose **Use**.

The ChatGPT directory and connections require an active Codex sign-in on your PC. Your selected model receives results from actions you approve. Choosing a folder allows file names to be listed. Select tools again when switching conversations or providers. Account permissions and actions available to Codex vary by app. Multi-step tasks can use several model calls.

## Updates

If you use an earlier version, install 3.1 manually. From 3.1 onwards, the app checks GitHub on startup and every six hours while running. You can also use **Settings → Check for updates**.

- **Update** downloads and verifies the latest stable ZIP, backs up the old executable and restarts the app. Save drafts and export temporary chats before updating.
- **Not now** postpones the prompt until you reopen the app.
- **Skip this version** dismisses this release only. Manual checks remain available.

Run the app without administrator privileges from a writable folder. Your profile and saved chats remain on this PC. If installation fails, extract the new ZIP manually.

## Privacy and troubleshooting

Chat history is stored under your Windows profile. The selected tool receives the recent conversation and any included text attachments. You can start a new chat before changing services. Temporary chats stay out of the app’s history. Provider retention policies and billing settings still apply.

If a service is missing, update its official tool, sign in and use **Settings → Connections → Refresh connections**. **Copy diagnostics** provides the tool versions, status and model and limit counts. See the [Windows guide](docs/README.txt) for more details.

## Build on Windows

Install the .NET 8 SDK. From the repository root, run

```powershell
dotnet publish src/Caldas.csproj -c Release -o dist
```

Open `dist\Caldas GPT.exe`. WebView2 [license](src/license.txt) and [notices](src/notice.txt) are included in the application.

Caldas GPT is an independent desktop client.
