# Talia Agents

Public, declarative Talia agent packages. Package sources live in `packages/`; a package has `talia-extension.json`, `agent.json`, and any private skill assets it owns.

The official store publishes fifteen specialists, including the development team described in [DEVELOPMENT-TEAM.md](DEVELOPMENT-TEAM.md). `assistant` and `general-researcher` are source packages bundled by Talia desktop for fresh profiles; they do not appear in the public catalog. Other legacy agent packages are kept here for reference and compatibility but are not advertised in the official store catalog. Existing installs are not removed by adding or publishing a package.

Shared skill references use namespaced IDs declared in each agent package's dependencies. Private agent skills remain bundled under `skills/<id>/`.

Repository: https://github.com/Talia-Orchestrator/talia-agents

Run npm test to validate package metadata and shared skill dependencies against the public skills repository and store packer. Pull requests use the same secrets-free check.

## Security Engineer

`security-engineer` is the IT/security specialist (`"category": "it-security"`). It depends on the five shared skills `security-threat-modeling`, `security-code-review`, `security-dependency-audit`, `security-pentest` and `security-reporting`, plus `deliverable-review`. It works without artificial limits on the user's own applications, code, test environments, CTFs and authorized engagements, verifies the authorized scope before any active test on third-party systems, and never uses destructive techniques, denial of service, mass attacks or detection evasion for malicious purposes. See [the package](packages/security-engineer/README.md). The package is source only until the store selects, rebuilds and signs it.

An agent manifest may declare an optional `category` code validated by the public `talia-store` packer; `agent.json` keeps the same code for the desktop host.
