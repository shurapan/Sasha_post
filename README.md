# Sasha Post

Local mail dashboard for a manual QA workshop. Node.js 20+ is sufficient. Run `npm start` and open http://127.0.0.1:4173. No npm install required.

Click **Use demo account**, then **Sign in**. Alternatively use `oleksandr@example.test` and `Post2027!`. The account and messages are fictional fixtures. Use demo data only. The browser stores read status locally and the sign-in flag in session storage. To reset, clear site data for this origin or start a fresh browser profile.

## QA handoff

The existing dashboard is on main. Test feature/starred against qa/story.md or the matching Jira Story. Read the requirements before reviewing the diff. Keep the PR open. Save local outputs under qa/output/. The skills directory is intentionally empty.

VS Code users can start individual servers from .vscode/mcp.json. GitHub and Jira require OAuth. Qase requires a project and an API token entered in the protected prompt. Playwright MCP uses a local browser. The first npx run needs internet access. The site itself works offline.
