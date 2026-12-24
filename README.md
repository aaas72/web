# impostorwatch web

**A public page that lists packages imitating official Stellar tools, with the evidence for each one.**

![Status](https://img.shields.io/badge/status-planned-lightgrey.svg) [![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)

> **Status:** planned. There is no code or data here yet. Work starts when the main tool can run on a schedule and save its results. The main project is [impostorwatch/impostorwatch](https://github.com/impostorwatch/impostorwatch).

## Why this exists

[impostorwatch](https://github.com/impostorwatch/impostorwatch) runs on the command line. A developer who is about to install a package wants a quicker answer: is this the real one?

## What we are building

| Page | What it shows |
|---|---|
| Official | Official packages, each with a link to its source |
| Lookalikes | Names found, the verdict, the reasons and the date first seen |
| Check | Type a package name and read the latest result |
| Correction | How a package owner can tell us that we are wrong |

## How it fits together

```mermaid
flowchart LR
    A[npm and OSV] --> B[impostorwatch<br/>scheduled scan]
    B -->|JSON| C[web]
    C --> D[Developer]
    D -->|this is wrong| E[Correction issue]
```

## Decisions and why

- **The verdict words come from the main tool, unchanged.** The site must not turn "looks similar" into something stronger.
- **Suspects are not published straight away.** A new, unconfirmed suspect goes to the package site privately first. Publishing at once could also advertise a harmful package.
- **No links that install a suspect.** The site shows the name as plain text.

## First version

It is finished when all of these are true:

- [ ] The page is built from the JSON of a sample scan.
- [ ] Every verdict has a plain explanation beside it.
- [ ] "Looks similar" clearly says that it is not an accusation.
- [ ] The page shows when the last scan finished and warns when it is old.
- [ ] It works on a phone, with a keyboard and with a screen reader.

Planned layout:

```text
src/pages/        official, lookalikes, check, correction
src/components/   verdict, evidence, scan date
sample/           saved scan results
```

The planned language is TypeScript. The framework will be chosen in the first design issue.

## Roadmap

| Stage | Work |
|---|---|
| 1 | Lookalike list from a sample scan |
| 2 | Official list and check page |
| 3 | History of each name |
| 4 | More package sites |

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md) first. In short: pick an open issue, say you are taking it, keep the pull request to that one issue, and include a test.

We plan to apply to the [Stellar Wave on Drips](https://www.drips.network/wave/stellar), where contributors earn points for finished issues. **This repository is not listed there yet.** Until it is, contributions are welcome but earn no Drips points.

## Security

Please do not open a public issue about a security problem. [SECURITY.md](SECURITY.md) explains what to do.

## Related projects

This is one of six open-source projects that help people check whether the Stellar software they depend on is safe. Each one works alone.

| Project | Problem it looks at |
|---|---|
| [auditmatch](https://github.com/auditmatch/auditmatch) | Audited code that changed after the audit |
| [domainwarden](https://github.com/domainwarden/domainwarden) | Project websites taken over by attackers |
| [forkready](https://github.com/forkready/forkready) | Apps that break when the network upgrades |
| [ledgersentry](https://github.com/ledgersentry/ledgersentry) | Ledger data that no longer adds up |
| [contractcontact](https://github.com/contractcontact/contractcontact) | Contracts with no way to reach their owner |

## License

[Apache License 2.0](LICENSE)
