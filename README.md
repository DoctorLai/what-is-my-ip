# what-is-my-ip

<!-- Build & quality -->

[![CI](https://github.com/DoctorLai/what-is-my-ip/actions/workflows/ci.yml/badge.svg)](https://github.com/DoctorLai/what-is-my-ip/actions/workflows/ci.yml)
[![Node.js](https://img.shields.io/badge/node-20.19%20%7C%2022.13%20%7C%2024%2B-339933?logo=node.js&logoColor=white)](https://nodejs.org)
[![Manifest V3](https://img.shields.io/badge/manifest-v3-blue.svg)](show-ip/manifest.json)
[![Code style: prettier](https://img.shields.io/badge/code_style-prettier-ff69b4.svg)](https://prettier.io)
[![License](https://img.shields.io/github/license/DoctorLai/what-is-my-ip.svg)](LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

<details>
<summary>Repository activity and languages</summary>

<!-- Repository stats -->

[![GitHub stars](https://img.shields.io/github/stars/DoctorLai/what-is-my-ip.svg?style=flat&logo=github)](https://github.com/DoctorLai/what-is-my-ip/stargazers)
[![GitHub forks](https://img.shields.io/github/forks/DoctorLai/what-is-my-ip.svg?style=flat&logo=github)](https://github.com/DoctorLai/what-is-my-ip/network/members)
[![GitHub watchers](https://img.shields.io/github/watchers/DoctorLai/what-is-my-ip.svg?style=flat&logo=github)](https://github.com/DoctorLai/what-is-my-ip/watchers)
[![GitHub open issues](https://img.shields.io/github/issues/DoctorLai/what-is-my-ip.svg)](https://github.com/DoctorLai/what-is-my-ip/issues)
[![GitHub open PRs](https://img.shields.io/github/issues-pr/DoctorLai/what-is-my-ip.svg)](https://github.com/DoctorLai/what-is-my-ip/pulls)

<!-- Activity & size -->

[![Last commit](https://img.shields.io/github/last-commit/DoctorLai/what-is-my-ip.svg)](https://github.com/DoctorLai/what-is-my-ip/commits)
[![Commit activity](https://img.shields.io/github/commit-activity/m/DoctorLai/what-is-my-ip.svg)](https://github.com/DoctorLai/what-is-my-ip/graphs/commit-activity)
[![Repo size](https://img.shields.io/github/repo-size/DoctorLai/what-is-my-ip.svg)](https://github.com/DoctorLai/what-is-my-ip)
[![Top language](https://img.shields.io/github/languages/top/DoctorLai/what-is-my-ip.svg?logo=javascript)](https://github.com/DoctorLai/what-is-my-ip/search?l=javascript)
[![JavaScript](https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2FDoctorLai%2Fwhat-is-my-ip%2Fbadges%2Fjavascript.json)](https://github.com/DoctorLai/what-is-my-ip/search?l=javascript)
[![Code size](https://img.shields.io/github/languages/code-size/DoctorLai/what-is-my-ip.svg)](https://github.com/DoctorLai/what-is-my-ip)

</details>

<!-- Chrome Web Store -->

[![Chrome Web Store](https://img.shields.io/chrome-web-store/v/opljiobgnagdjikipnagigiacllolpaj.svg?label=chrome%20web%20store)](https://chrome.google.com/webstore/detail/show-my-ip-addresses-exte/opljiobgnagdjikipnagigiacllolpaj)
[![Users](https://img.shields.io/chrome-web-store/users/opljiobgnagdjikipnagigiacllolpaj.svg)](https://chrome.google.com/webstore/detail/show-my-ip-addresses-exte/opljiobgnagdjikipnagigiacllolpaj)
[![Rating](https://img.shields.io/chrome-web-store/rating/opljiobgnagdjikipnagigiacllolpaj.svg)](https://chrome.google.com/webstore/detail/show-my-ip-addresses-exte/opljiobgnagdjikipnagigiacllolpaj)

A lightweight **Chrome extension** that shows both your **external (public)** and **local (internal)** IP addresses in a single click. Each address is labelled by family (**IPv4 / IPv6**) and scope (**public / private**), and your previous public IPs are remembered so you can spot when your address changes.

[Tutorial](https://doctorlai.github.io/what-is-my-ip/) · [Ask DeepWiki](https://deepwiki.com/DoctorLai/what-is-my-ip)

<img src="docs/popup.png" width="300" alt="Popup with the external, previous external, and local IP addresses" />

## Contents

- [Features](#features)
- [Install](#install)
- [Usage](#usage)
- [Privacy](#privacy)
- [Security](#security)
- [Development](#development)
- [Project structure](#project-structure)
- [Building for the Chrome Web Store](#building-for-the-chrome-web-store)
- [Contributing](#contributing)
- [Support](#support)
- [Release history](#release-history)
- [License](#license)

## Features

- 🌐 Public IP looked up via two independent APIs for redundancy.
- 🏠 Local IPs discovered over WebRTC — no extra permissions needed.
- 🏷️ Each address tagged `IPv4/IPv6` and `public/private`.
- 🕑 Remembers previous public IPs (capped) so you can detect changes.
- 🔄 One-click **Refresh** — with a busy indicator — to re-check without reopening the popup.
- 🌓 Automatic **dark mode** that follows your system theme.
- 📋 One-click copy-to-clipboard for every field.
- 🌍 Localised extension metadata for supported browser locales.

## Install

- **Chrome Web Store:** <https://chrome.google.com/webstore/detail/show-my-ip-addresses-exte/opljiobgnagdjikipnagigiacllolpaj>
- **Web tool:** <https://helloacm.com/what-is-my-ip/>
- **From source:** `chrome://extensions` → enable _Developer mode_ → _Load unpacked_ → select the [show-ip](show-ip) folder.

## Usage

1. Click the **Show My IP** toolbar icon to open the popup.
2. Your **external** IP appears at the top, your **local** IP(s) below, and any
   **previously seen** public IPs in the middle.
3. Use the 📋 button on any field to copy it, **Refresh** to re-check, or
   **Clear** to forget the saved history.
4. Tick **Show API Log** to see which lookup endpoint answered.

## Privacy

This extension is intentionally minimal and collects **no analytics**:

- **External IP** is fetched from `what-is-my-ip.functionapi.workers.dev` and
  `api.ipify.org`. Only those endpoints are listed in `host_permissions`.
- **Local IPs** are discovered in your browser via WebRTC and are never sent
  anywhere.
- **Previous public IPs** are stored with `chrome.storage.sync` (so they follow
  your Chrome profile) purely so you can spot changes — clear them anytime with
  the **Clear** button.
- The only Chrome permission requested is `storage`.

See [PRIVACY.md](PRIVACY.md) for the full privacy policy.

## Security

Found a security issue? Please **do not** open a public issue. Follow the
responsible-disclosure process described in [SECURITY.md](SECURITY.md) to report
it privately.

## Development

```bash
nvm use            # optional: select the recommended Node.js version
npm ci             # install the locked dev tooling
npm test           # run unit tests
npm run coverage   # tests + coverage report (enforces a minimum threshold)
npm run lint       # ESLint
npm run format     # Prettier (write)
npm run check      # lint + format check + coverage + build (run before a PR)
npm run build      # package show-ip/ into dist/show-ip-<version>.zip
npm run build:site # build the tutorial site into dist/site/
```

The browser-independent logic lives in [show-ip/js/iputils.js](show-ip/js/iputils.js) as a UMD module so it runs unchanged in the extension and under Jest. DOM/Chrome wiring stays in [show-ip/js/ip.js](show-ip/js/ip.js).

### Testing

Unit tests run in Node with Jest. Enforced coverage includes the pure extension
helpers in [show-ip/js/iputils.js](show-ip/js/iputils.js) and the coverage report
renderer in [scripts/coverage-report.js](scripts/coverage-report.js). The
DOM/Chrome wiring in [show-ip/js/ip.js](show-ip/js/ip.js) is outside the numeric
coverage scope; focused mocks, packaging invariants, and manual Chrome testing
cover that integration boundary.

The suite also asserts manifest/package version synchronization, network
endpoint permissions, and locale integrity. `npm run coverage` enforces a
minimum threshold (95% statements/lines/functions, 90% branches) and fails the
build if coverage drops below it. Pull requests receive an updated coverage
comment with totals, targets, and per-file results after CI completes.

### Tutorial site

CI deploys the [tutorial](https://doctorlai.github.io/what-is-my-ip/) in [docs](docs)
to GitHub Pages from `main`. To turn its ads on or off or change the AdSense
client ID, edit [docs/site.json](docs/site.json).

## Project structure

```text
show-ip/              Extension source (Manifest V3)
  manifest.json       MV3 manifest (localised name/description)
  main.html           Popup markup + styles
  js/iputils.js       Pure, tested helpers (validation, classification, parsing)
  js/ip.js            Popup logic / DOM + Chrome API wiring
  _locales/           Localised extension name and short description
docs/                 Tutorial site and its AdSense settings (site.json)
tests/                Jest unit tests (helpers + packaging invariants)
scripts/build.js      Cross-platform zip packager for the Web Store
scripts/build-site.js Builds the tutorial site
scripts/coverage-report.js  Validates and renders PR coverage reports
.github/
  workflows/ci.yml    CI: lint, format, tests on Node 20/22, coverage, build + tutorial deploy
  workflows/coverage-report.yml  Secure PR coverage comment publisher
  workflows/badges.yml  Publishes JavaScript percentage to the badges branch
  dependabot.yml      Weekly npm + GitHub Actions dependency updates
  ISSUE_TEMPLATE/     Bug report & feature request forms
CONTRIBUTING.md       Contributor guide
SECURITY.md           Security policy & disclosure process
PRIVACY.md            Privacy policy
SUPPORT.md            Support channels and reporting guidance
CHANGELOG.md          Versioned release history
```

## Building for the Chrome Web Store

```bash
npm run build
```

This reads the version from [show-ip/manifest.json](show-ip/manifest.json) and
writes `dist/show-ip-<version>.zip`. The packager is pure Node (via `archiver`),
so it works on Windows, macOS and Linux without a system `zip` binary. Upload
the resulting zip in the [Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/devconsole).
Use the short and detailed descriptions in [STORE_LISTING.md](STORE_LISTING.md)
for the listing; do not append a language or locale list.

## Contributing

PRs welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) and run `npm run check`
before submitting.

## Support

Read [SUPPORT.md](SUPPORT.md) for troubleshooting and issue-reporting guidance.
To support ongoing maintenance: <https://www.paypal.me/doctorlai/3>.

## Release history

See [CHANGELOG.md](CHANGELOG.md) for notable changes by version.

## Related posts

- [Adding Clipboard Support to Chrome Extension: Show My IP Addresses](https://helloacm.com/adding-clipboard-support-to-chrome-extension-show-my-ip-addresses-external-and-local/)

## License

[MIT](LICENSE)
