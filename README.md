# Playwright + TypeScript test automation framework

UI and API test automation built with Playwright and TypeScript: page objects, reusable interaction components, custom fixtures, a typed API client, and a GitHub Actions pipeline that runs the whole suite on every push.

Everything runs against public demo sites, so the suite needs no account, no VPN and no company data.

## Stack

| Layer | Choice |
| --- | --- |
| Test runner | Playwright Test |
| Language | TypeScript (strict mode) |
| UI targets | saucedemo.com, the-internet.herokuapp.com |
| API target | jsonplaceholder.typicode.com |
| Browsers | Chromium, Firefox |
| CI | GitHub Actions, HTML report uploaded as an artifact |

## Layout

```
.
├── src
│   ├── components        # reusable interactions, no page knowledge
│   │   ├── DataTable.ts
│   │   ├── Dropdown.ts
│   │   ├── ModalAlert.ts
│   │   ├── FileUpload.ts
│   │   └── ConditionalAction.ts
│   ├── pages             # page objects, one per screen
│   │   ├── BasePage.ts
│   │   ├── LoginPage.ts
│   │   ├── InventoryPage.ts
│   │   ├── CartPage.ts
│   │   ├── CheckoutFormPage.ts
│   │   ├── CheckoutOverviewPage.ts
│   │   ├── DropdownPage.ts
│   │   ├── AlertsPage.ts
│   │   ├── UploadPage.ts
│   │   └── DynamicLoadingPage.ts
│   ├── api               # typed client for the public posts API
│   │   ├── PostsApi.ts
│   │   └── types.ts
│   ├── fixtures          # test fixtures that wire pages and API together
│   │   └── test.ts
│   └── data              # demo accounts, product names, site URLs
│       ├── users.ts
│       └── urls.ts
├── tests
│   ├── ui
│   │   ├── login.spec.ts
│   │   ├── inventory.spec.ts
│   │   ├── checkout.spec.ts
│   │   └── components.spec.ts
│   ├── api
│   │   └── posts.spec.ts
│   └── fixtures
│       └── upload-sample.csv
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
| `checkout.spec.ts` | saucedemo | a two product request submitted end to end, missing postal code refused by the form, a row found in the cart and removed |
| `components.spec.ts` | the-internet | full dropdown option list then a choice, alert and confirm and prompt dialogs answered, uploaded file reported by name, element that loads late retried until it appears |
| `posts.spec.ts` | jsonplaceholder | list, read one by id, create, update, delete |

29 test executions: 12 UI specs on two browsers, plus 5 API specs.

## Design notes

**Page objects own the DOM.** Specs never hold a selector. Each page exposes intent-level methods (`login()`, `addToCart()`, `completeOrCancel()`) and the locators stay in one file, so a UI change breaks one place instead of every spec.

**Reusable components, no page knowledge.** `DataTable`, `Dropdown`, `ModalAlert`, `FileUpload` and `ConditionalAction` each solve one interaction that shows up in every enterprise test suite: finding a row by its text and acting inside it, asserting a dropdown's whole option list before choosing, answering native dialogs, uploading a file and reading back what the page reports, and clicking whichever of two mutually exclusive buttons is actually available. They were rebuilt from enterprise suites that could not be published, against public demo sites, so the patterns are real and the code is shareable.

**Fixtures instead of `beforeEach`.** `src/fixtures/test.ts` extends the base test with every page object and the API client. A spec asks for what it needs and Playwright builds a fresh instance per test. Specs read as the scenario, with no setup noise.

**Typed API client.** `PostsApi` wraps the request context and returns typed objects, so assertions read `post.title` instead of `body["title"]`. Auth headers, retries or logging would be added in one place.

**No fixed waits.** The suite relies on Playwright auto-waiting and web-first assertions. The two places that need more are explicit and commented: the HTML5 retry loop in `DynamicLoadingPage`, where a reload is the retry, and `ModalAlert`, which attaches its dialog listener before the click that opens the dialog.

**Debugging artifacts.** Trace on first retry, screenshot on failure, video retained on failure. CI retries twice and uploads the HTML report for every run, including failed ones.

## Configuration

All three base URLs can be overridden without editing code:

| Variable | Default |
| --- | --- |
| `UI_BASE_URL` | `https://www.saucedemo.com` |
| `THE_INTERNET_URL` | `https://the-internet.herokuapp.com` |
| `API_BASE_URL` | `https://jsonplaceholder.typicode.com` |

## Notes

- Every credential in `src/data/users.ts` is a demo account published by the demo site itself.
- The API is a public fake API: create and update echo the submitted values and nothing is persisted, so the specs assert the echo rather than a later read.
- The demo sites are third-party and can be slow; retries are enabled on CI only.
