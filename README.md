# Playwright Cross-Browser & Cross-Device Suite

Demonstrates running the same test suite across **3 desktop browsers** (Chromium, Firefox, WebKit) and **4 mobile/tablet viewports** using Playwright's built-in device emulation.

![Playwright Tests](https://github.com/<your-username>/playwright-cross-browser-suite/actions/workflows/playwright.yml/badge.svg)

---

## Browsers & Devices Covered

| Project | Engine | Viewport |
|---|---|---|
| Chromium | Blink | Desktop 1280x720 |
| Firefox | Gecko | Desktop |
| WebKit | WebKit | Desktop (Safari) |
| Mobile Chrome | Blink | Pixel 5 (393x851) |
| Mobile Safari | WebKit | iPhone 12 (390x844) |
| iPhone SE | WebKit | 375x667 |
| iPad | WebKit | 810x1080 |
| iPad Pro | WebKit | 834x1194 |

---

## Project Structure

```
playwright-cross-browser-suite/
├── tests/
│   ├── cross-browser.spec.ts     # Core tests run on ALL browsers
│   ├── responsive.spec.ts        # Layout & touch interaction tests
│   └── browser-specific.spec.ts  # Browser compatibility edge cases
├── pages/                        # Page Object Model
│   ├── LoginPage.ts
│   └── InventoryPage.ts
├── fixtures/
│   └── index.ts                  # Custom fixtures with auth
├── .github/
│   └── workflows/
│       └── playwright.yml        # Matrix CI: each browser in parallel
└── playwright.config.ts          # All 9 browser/device projects
```

---

## Key Concepts Demonstrated

- **Multi-project config**: Single `playwright.config.ts` defines all 9 browser/device targets
- **Device emulation**: Uses Playwright's built-in `devices` dictionary (Pixel 5, iPhone 12, iPad, etc.)
- **Parallel execution**: GitHub Actions matrix strategy runs each browser in a separate job simultaneously
- **Touch vs click**: Playwright transparently handles `tap` on mobile vs `click` on desktop
- **Viewport-aware assertions**: Tests verify layout is usable at each screen size
- **Same test, multiple contexts**: Tests are written once and automatically run against all configured devices

---

## Getting Started

```bash
git clone https://github.com/<your-username>/playwright-cross-browser-suite.git
cd playwright-cross-browser-suite
npm install
npx playwright install
```

### Run Tests

```bash
# Run all browsers and devices
npm test

# Run specific browser only
npm run test:chrome
npm run test:firefox
npm run test:safari

# Run mobile devices only
npm run test:mobile

# Run tablet only
npm run test:tablet

# Interactive UI mode
npm run test:ui
```

---

## CI/CD Strategy

The GitHub Actions workflow uses a **matrix strategy** — each desktop browser runs in its own parallel job, so the full suite finishes in the time of the slowest single browser, not the sum of all.

```yaml
strategy:
  fail-fast: false       # other browsers continue if one fails
  matrix:
    project: [chromium, firefox, webkit]
```

---

## Technologies Used

- [Playwright](https://playwright.dev/) v1.44+
- TypeScript
- GitHub Actions (matrix builds)
