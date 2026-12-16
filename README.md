<h1 align="center">RelayCode</h1>

<p align="center">The open-source control plane for coding agents.</p>

<p align="center">
  <a href="https://github.com/yug-dev0/relaycode"><strong>GitHub</strong></a> ·
  <a href="./docs/README.md">Docs</a> ·
  <a href="mailto:yug.dev04@gmail.com">Contact</a>
</p>

RelayCode runs coding agents on your machine and gives them one fast, unified interface across **desktop**, **web**, and **mobile**. Start a thread at your desk, then review diffs or approve the next step from your phone.

It works with Claude Code, Codex, OpenCode, Grok Build, Antigravity, Kiro, Pi, Muse Code, `fx`, and any [ACP](./docs/user/providers-acp.md) agent. If an agent is set up on your computer, RelayCode can control it.

## Highlights

- **Your subscriptions.** RelayCode does not resell tokens. It drives the agents you are already signed in to.
- **Every agent in one place.** Switch models or providers mid-thread and delegate tasks across agents.
- **Desktop, web, and mobile.** One host server, and every client stays in sync over WebSocket RPC.
- **Remote ready.** Run agents on any machine and connect over LAN, SSH, Tailscale, or RelayConnect.
- **Git built in.** Each thread can run in its own isolated worktree with hidden-ref checkpoints, live diffs, and one-click PR actions.
- **Performance first.** Built on Effect, SQLite projections, and Vite+ with strict wire budgets.
- **Open source.** Licensed under the [MIT License](./LICENSE).

## Quick Start (Development)

From the repository root:

```bash
pnpm install
pnpm run dev
```

Open the pairing URL printed by the dev runner in your browser to authenticate and launch the UI.

## Maintainer

Maintained by **Yug Patel** ([yug-dev0](https://github.com/yug-dev0) · [yug.dev04@gmail.com](mailto:yug.dev04@gmail.com)).

## Documentation

- [User Guide](./docs/user/README.md)
- [Development Runbook](./docs/operations/00_development.md)
- [Architecture Overview](./docs/internals/01_architecture.md)
- [All Docs](./docs/README.md)

## License

Licensed under the [MIT License](./LICENSE).
