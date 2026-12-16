# CLI reference (`relaycode`)

The `relaycode` command runs and manages RelayCode servers, background services, remote access, threads, workflows, and diagnostics. Run `t3 --help` or `t3 <command> --help` for full flags.

See [Install RelayCode](./install.md#command-line) for installation (`curl -fsSL https://relaycode.dev/install.sh | sh`, `irm https://relaycode.dev/install.ps1 | iex`, or `npx relaycode@latest`).

## Running and connecting

| Command                  | Description                                                                                                                        |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------- |
| `t3 [path]` / `t3 start` | Start a foreground server and open the web app (optionally in a project directory).                                                |
| `relaycode serve`        | Start the server without opening a browser (`--lan`, `--tailscale-serve`, `--host`, `--port`, `--base-dir`).                       |
| `relaycode app [path]`   | Open a directory as a project/thread in the running desktop app.                                                                   |
| `relaycode up`           | Interactive setup for remote access (RelayConnect and/or LAN) plus background service (`--connect`, `--lan`, `--no-lan`, `--yes`). |
| `relaycode connect`      | Manage RelayConnect (`relaycode connect`, `--for <email>`, `request`, `status`, `login`, `logout`, `link`, `unlink`).              |
| `relaycode status`       | Show how other devices can reach this host (`--json`).                                                                             |
| `relaycode pair`         | Generate a one-time pairing URL / QR code (`--tailscale`, `--scope <scope>`).                                                      |

## Background service and updates

| Command                      | Description                                                                                                                                         |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `relaycode service`          | Manage the background service (`install`, `status`, `restart`, `uninstall`, `protect [--undo]`). See [Background service](./background-service.md). |
| `relaycode update [version]` | Update `relaycode` and the service (`--channel nightly`, `--allow-downgrade`, `--yes`).                                                             |
| `relaycode install`          | Install this version as the `relaycode` command. To install the background service, run `relaycode service install`.                                |
| `relaycode uninstall`        | Remove the launcher, background service, and downloaded versions (keeps `~/.relaycode/userdata` and `service.env`).                                 |

## Threads, projects, and workflows

| Command              | Description                                                                                                                                                                                                                |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `relaycode thread`   | Script threads on the host (`start`, `send`, `show`, `configure`, `list`; supports `--wait`, `--json`, `--worktree`, `--provider`, `--model`, `--option`). See [Host scripts](./outside-agents.md#host-scripts-t3-thread). |
| `relaycode project`  | Manage projects on the host (e.g. `relaycode project add <path> --track <folder>`).                                                                                                                                        |
| `relaycode workflow` | Start and steer durable workflows (`start`, `list`, `show`, `resume`, `cancel`, `questions`, `signal`, `withdraw`, `hooks`, `store`). See [Workflows](./workflows.md).                                                     |

## Environments, auth, themes, and policy

| Command                 | Description                                                                                                                                                                                  |
| ----------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `relaycode environment` | Name this environment on every device (`relaycode environment name "Big Box"`, `--reset`), or link peer environments (`link <addr> --pairing-code <code> --access <mode>`, `--from <file>`). |
| `relaycode auth`        | Manage pairing codes, sessions, and RelayConnect device approvals (`pairing create`, `session list/revoke/issue`, `connect-device list/approve/revoke`).                                     |
| `relaycode theme`       | Manage server-published themes (`set <id>`, `clear`, `show`). See [Appearance](./appearance.md#environment-themes).                                                                          |
| `relaycode policy`      | Validate, inspect, and generate MDM/GPO templates for [managed policies](./managed-policy.md) (`check`, `show`, `settings`, `templates`).                                                    |

## Diagnostics and maintenance

| Command                   | Description                                                                                                |
| ------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `relaycode doctor`        | Inspect database size and reclaim disk space (`--dry-run`, `--fix`); names a settings file it cannot read. |
| `relaycode browser setup` | One-time Linux host setup (AppArmor sandbox profile, libraries, fonts) for the headless preview browser.   |
| `relaycode trace summary` | Summarize local server trace latency and errors (`--since 30m`, `--limit 50`).                             |
| `relaycode triage`        | Launch Claude Code, Codex, or Antigravity in your terminal with the T3 triage playbook.                    |
| `relaycode feedback`      | Send or inspect agent feedback reports (`list [--json]`, `--kind`, `--subject`, `--expected`, `--actual`). |
