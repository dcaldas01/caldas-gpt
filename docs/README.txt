CALDAS GPT 3.1   |   Windows x64

1. Close any earlier version, extract the ZIP and open Caldas GPT.exe.
2. Select English or Português and enter a display name. To change either
   later, click your name at the bottom of the sidebar and open Settings.
3. Click the model name at the top. Choose Codex, Claude or Gemini and
   select an available model. Only the service you use needs to be installed.
4. Select Remaining usage to see the limits reported by each service.
   Use the refresh button to update the numbers. Token counts for the last
   response are separate from account limits.

Apps and tools

Choose Codex, Claude or Gemini. In Tools, enable only what you need for this conversation. Claude and Gemini can use local tools even when Codex is not installed.

- Choose a folder and ask “List the files here and summarize notes.txt”. You can also create new TXT, MD and CSV files.
- Select a Windows application window to read text, press buttons and fill supported fields. The built-in browser opens HTTPS pages in its own window.
- In Apps, search for a service and choose Connect. Authorize access in ChatGPT, return to Caldas GPT, refresh the list and choose Use. For an existing connection, just choose Use.

The ChatGPT directory and connections require an active Codex sign-in on your PC. Your selected model receives results from actions you approve. Choosing a folder allows file names to be listed. Select tools again when switching conversations or providers. Account permissions and actions available to Codex vary by app. Multi-step tasks can use several model calls.

Updates

If you use an earlier version, install 3.1 manually. From 3.1 onwards, the app checks GitHub on startup and every six hours while running. You can also use Settings → Check for updates.

- Update downloads and verifies the latest stable ZIP, backs up the old executable and restarts the app. Save drafts and export temporary chats before updating.
- Not now postpones the prompt until you reopen the app.
- Skip this version dismisses this release only. Manual checks remain available.

Run the app without administrator privileges from a writable folder. Your profile and saved chats remain on this PC. If installation fails, extract the new ZIP manually.

CONNECTIONS
Click your profile, then Connections. Sign in through the official tool
on your own PC. Never enter a password in chat.

• Codex — open Codex in ChatGPT for Windows and sign in.
  https://chatgpt.com/download/
• Claude — use an up-to-date native installation of Claude Code.
  In a terminal, run claude auth login. Use /usage to compare limits.
  https://code.claude.com/docs/en/setup
  https://code.claude.com/docs/en/costs
• Gemini — sign in to Antigravity CLI with agy login. Check your models
  and quota with agy models and agy usage. Google AI Plus may only report a
  weekly limit. The app shows Antigravity quotas.
  https://antigravity.google/docs/install/?tab=cli
  https://antigravity.google/docs/plans/
  https://antigravity.google/docs/cli/commands/usage/

Verify the account and billing method in each official tool. API usage
may incur charges depending on your settings. Your display name is local
and does not change the active account. Chat history belongs to your Windows
profile. Start a new chat to avoid sharing previous messages and attachments
when switching services. Each provider has its own data retention policy.

TROUBLESHOOTING
In Settings > Connections, select the service and click Refresh connections.
If it still fails, click Copy diagnostics. This summary includes versions,
connection status and counts of models and limits. It excludes names, emails,
chat messages, passwords and authentication data.

Windows dependencies, if prompted
.NET Desktop Runtime 8 for Windows x64
https://dotnet.microsoft.com/en-us/download/dotnet/8.0
Microsoft Edge WebView2 Runtime
https://developer.microsoft.com/en-us/microsoft-edge/webview2/
