# Playwright + TypeScript test automation framework

UI and API test automation built with Playwright and TypeScript: page objects, custom fixtures, a typed API client, and a GitHub Actions pipeline that runs the whole suite on every push.

The suite runs against public demo sites only, so it needs no account, no VPN and no company data.

## Stack

| Layer | Choice |
| --- | --- |
| Test runner | Playwright Test |
| Language | TypeScript (strict mode) |
| UI targets | saucedemo.com, the-internet.herokuapp.com |
| API target | api.restful-api.dev |
| Browsers | Chromium, Firefox |
| CI | GitHub Actions, HTML report uploaded as an artifact |

## Layout

```
.
├── src
│   ├── pages            # page objects, one per screen
│   │   ├── BasePage.ts
│   │   ├── LoginPage.ts
│   │   ├── InventoryPage.ts
│   │   └── DragAndDropPage.ts
│   ├── api              # typed client for the public objects API
│   │   ├── ObjectsApi.ts
│   │   └── types.ts
│   ├── fixtures         # test fixtures that wire pages and API together
│   │   └── test.ts
│   └── data             # demo accounts, product names, site URLs
│       ├── users.ts
│       └── urls.ts
├── tests
│   ├── ui
│   │   ├── login.spec.ts
│   │   ├── inventory.spec.ts
│   │   └── drag-and-drop.spec.ts
│   └── api
│       └── objects.spec.ts
├── .github/workflows/playwright.yml
├── playwright.config.ts
├── tsconfig.json
└── package.json
```

## Run it

```bash
npm ci
npx playwright install --with-deps chromium firefox
npm test
```

Useful scripts:

| Command | What it does |
| --- | --- |
| `npm test` | Full suite, all projects |
| `npm run test:ui` | UI specs in Chromium and Firefox |
| `npm run test:api` | API specs only |
| `npm run test:headed` | UI specs in Chromium with a visible browser |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run report` | Open the last HTML report |

## Coverage

| Spec | Target | Cases |
| --- | --- | --- |
| `login.spec.ts` | saucedemo | valid login reaches the product list, locked out user refused, wrong password rejected |
| `inventory.spec.ts` | saucedemo | sort by price low to high, add two products and check the cart badge and cart contents |
| `drag-and-drop.spec.ts` | the-internet | native HTML5 drag swaps the two columns |
| `objects.spec.ts` | api.restful-api.dev | list, create and read back, update, delete then confirm 404 |

16 test executions: 6 UI specs on two browsers plus 4 API specs.

## Design notes

**Page objects own the DOM.** Specs never hold a selector. Each page exposes intent-level methods (`login()`, `sortBy()`, `addToCart()`) and the locators stay in one place, so a UI change breaks one file, not every spec.

**Fixtures instead of `beforeEach`.** `src/fixtures/test.ts` extends the base test with `loginPage`, `inventoryPage`, `dragAndDropPage` and `objectsApi`. A spec asks for what it needs and Playwright builds a fresh instance per test. Specs read as the scenario, with no setup noise.

**Typed API client.** `ObjectsApi` wraps the request context and returns typed `Device` objects, so assertions read `device.name` instead of `body["name"]`. Auth headers, retries or logging would be added in one place.

**No fixed waits.** The suite relies on Playwright auto-waiting and web-first assertions. The one place that needs more than a click, the HTML5 drag, dispatches real drag events with a shared `DataTransfer` and is commented where it happens.

**Debugging artifacts.** Trace on first retry, screenshot on failure, video retained on failure. CI retries twice and uploads the HTML report for every run, including failed ones.

## Configuration

Both base URLs can be overridden without editing code:

| Variable | Default |
| --- | --- |
| `UI_BASE_URL` | `https://www.saucedemo.com` |
| `THE_INTERNET_URL` | `https://the-internet.herokuapp.com` |
| `API_BASE_URL` | `https://api.restful-api.dev` |

## Notes

- Every credential in `src/data/users.ts` is a demo account published by the demo site itself.
- API specs create their own records and delete them, so repeated runs leave the public API as they found it.
- The demo sites are third-party and can be slow; retries are enabled on CI only.
