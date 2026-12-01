# Browser game build and test runbook

Read this with `package.json`, `package-lock.json`, `playwright.config.js` and `.github/workflows/browser-tests.yml` before running commands. They are the executable configuration; reconcile this runbook if they change. Apply the check-selection policy in `docs/token-efficient-workflow.md` rather than executing every command for every task.

## Build and install

The browser game is static HTML/JavaScript/JSON under `docs/`. There is **no compilation step or npm build/start/serve script**. Do not install Unity or modify its project to build the browser game.

Use Node22 (the GitHub CI baseline), npm with the committed lockfile, and Python3 (Python3.9+ for the DAG). Check `node --version`, `npm --version` and `python3 --version`. Playwright is pinned to1.56.1; `npm ci` installs the project packages, not browser binaries/system libraries. Do not silently regenerate the lockfile, upgrade packages or depend on another checkout's node_modules symlink.

From the selected checkout root, on a clean environment:

```sh
npm ci
npx playwright install chromium
```

Use an already installed compatible browser when the project supports it. CI uses `npx playwright install --with-deps chromium` on Ubuntu24.04. On managed Cloud, install missing OS libraries through the supported package helper/approval flow from the runtime skill rather than assuming sudo works. Do not mark browser validation complete until an actual browser run succeeds.

## Choose validation appropriate to the change

| Scope | Command / evidence |
| --- | --- |
| B7 focused simulation | `node tests-unit/campaign.test.js` |
| Relevant platoon regression | `node tests-unit/platoons.test.js` when its behavior is changed |
| All module assertions | `npm run test:unit` when warranted; CI always runs it |
| Affected Campaign browser cases | `npm test -- tests/campaign.spec.js` with a safe server configuration below; narrow with `--grep` when justified |
| Full browser release gate | `npm test` in CI/unreserved local configuration; exact source, artifacts and inspected applicable screenshots |
| DAG tooling, only when affected | `python3 -B -I -m unittest discover -s .agents/skills/work-dag/tests -v` |
| Recovery evidence/structure | `python3 scripts/verify-recovery.py --final`; add `--strict-preservation` only in the original recovery environment |

The old B7 diagnostic in the checkpoint intentionally fails until its actual defect is fixed. Do not reinterpret that failure as a broken environment or green feature acceptance. Simulation benchmarks listed in package.json are optional scoped research jobs, not startup/release prerequisites. Documentation-only work needs link/structure/configuration checks, not gameplay suites.

For deterministic UI scenarios read `docs/quality/control-testing.md` and use `?test` hooks. Keep real click/touch/cancellation/fullscreen coverage for relevant changes. Hooks, Chromium mobile emulation and screenshots do not establish physical Safari/Home Screen acceptance.

## Test server and Cloud-safe port override

Committed Playwright configuration starts Python on8000, points browser `baseURL` and server readiness at8000, and sets `reuseExistingServer:true`. Use `npm test` directly only where that port is free/unreserved or the existing listener has been verified as this exact checkout's server. Cloud reserves8000; never stop or reuse a managed authentication/browser service there. Setting `PORT` alone changes none of these hardcoded values.

Inspect listeners first (for example `ss -ltn`). Choose a free, unreserved port, such as3000 when available; consult current runtime guidance for reserved ports. This example creates only a task-owned temporary config, keeps the committed config unchanged, and fails rather than reusing an unrelated listener. Run from the checkout root; change3000 before use if occupied.

```sh
(
  export CHOPPER_TEST_ROOT="$PWD"
  export CHOPPER_TEST_PORT=3000
  CHOPPER_PW_CONFIG="$(mktemp /tmp/chopper-pw.XXXXXX.mjs)"
  trap 'rm -f -- "$CHOPPER_PW_CONFIG"' EXIT
  cat > "$CHOPPER_PW_CONFIG" <<'JS'
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
const root = process.env.CHOPPER_TEST_ROOT;
const port = Number(process.env.CHOPPER_TEST_PORT);
if (!root || !Number.isInteger(port) || port < 1024 || port > 65535) throw Error('Invalid test root/port');
const {default: base} = await import(pathToFileURL(resolve(root, 'playwright.config.js')).href);
const url = `http://127.0.0.1:${port}`;
export default {
  ...base,
  testDir: resolve(root, 'tests'),
  outputDir: resolve(root, 'test-results'),
  use: {...base.use, baseURL: url},
  webServer: {
    ...base.webServer,
    cwd: root,
    command: `python3 -m http.server ${port} --bind 127.0.0.1 --directory docs`,
    url,
    reuseExistingServer: false,
  },
};
JS
  npm test -- --config "$CHOPPER_PW_CONFIG" tests/campaign.spec.js
)
```

Use `--list` with that configuration for test discovery only; it does not validate gameplay or launch Chromium. Remove the trailing file filter only when a full suite is justified. Server ownership/outputs must be coordinated between agents.

For manual play, serve `docs/` with Python on a verified free unreserved port. Bind `0.0.0.0` when using a Cloud HTTP preview; obtain its exact authenticated URL from current runtime portal guidance. Use `/campaign.html` for Campaign, `/platoon-lab.html?study=combined` for the paid comparison, and preserve `/index.html` Flight School. Offer previews after builds and open only on request.

## Release evidence

CI (`browser-tests.yml`) uses Node22, `npm ci`, full unit checks, Chromium installation and full Playwright. It uploads `mobile-browser-evidence` from `docs/quality/evidence/` and `test-results/`. Source commit, CI result, independent review, user acceptance, merge and Pages deployment are distinct. Follow existing release rules; do not run every historical benchmark or change Pages settings as part of setup. Canonical public hosting is GitHub Pages, not the historical CDN preview.
