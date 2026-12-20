CALDAS GPT 3.0   |   Windows x64

1. Close any earlier version, extract the ZIP and open Caldas GPT.exe.
2. Select English or Português and enter a display name. To change either
   later, click your name at the bottom of the sidebar and open Settings.
3. Click the model name at the top. Choose Codex, Claude or Gemini and
   select an available model. Only the service you use needs to be installed.
4. Select Remaining usage to see the limits reported by each service.
   Use the refresh button to update the numbers. Token counts for the last
   response are separate from account limits.

Codex apps and tools

For everyday chat, just ask a question. To work with your data, select a Codex model and turn on the tools you need for this conversation.

- In Apps, search for a service and choose Connect. Authorize access in ChatGPT with your own account. Return to Caldas GPT, refresh the list and choose Use. For an existing connection, just choose Use.
- In Tools, select a local folder. Try asking “List the files here and summarize notes.txt”. You can also create new TXT, MD and CSV files without overwriting existing ones.
- Select a Windows application window to read text, press buttons and fill supported fields. The built-in browser opens HTTPS pages in its own window.

Selecting a folder allows the model to list file names. Review access requests before approving them. Results go to the model. Select the tools again when you switch conversations.

The directory comes from Codex and depends on your account, installed version and permissions. Only actions available to Codex are supported. Some apps may require their own interface. Claude and Gemini remain available for chat without these tools.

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
