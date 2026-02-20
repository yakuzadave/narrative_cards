---
description: "Run a repo health check: install deps, lint, build, and (optionally) confirm dev server responds."
name: "Dev Health Check"
argument-hint: "Optional: port (default 8080)"
agent: "agent"
---

Run a quick health check for this repo.

### Steps
1) Install deps (if needed)
2) Run:
   - `npm run lint`
   - `npm run build`
3) If dev server is running, verify it responds on port 8080.

### Preferred helper
If on Windows PowerShell, you may run:
- `powershell -File .github/skills/dev-health-check/scripts/dev-health.ps1 -Port 8080`

### Output
Report:
- Which commands ran
- Exit codes
- Any errors (ignore non-blocking warnings unless they break dev)
