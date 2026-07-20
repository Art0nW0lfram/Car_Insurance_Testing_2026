# Test Architecture

This project is organized with the same separation most teams use in larger automation repos:

- `tests/shared`
  Shared config and reusable test data/constants.
- `tests/ui/controls`
  Common UI wrappers such as buttons, inputs, selects, and generic controls.
- `tests/ui/pages`
- `tests/ui/fixtures`
  Page Object Model classes.
- `tests/ui/specs`
  UI Playwright specs.
- `tests/api/client`
  API client and request helpers.
- `tests/api/fixtures`
  API-specific Playwright fixtures and resource lifecycle helpers.
- `tests/api/specs`
  API contract and workflow tests.
- `tests/bdd/features`
  Gherkin feature files.
- `tests/bdd/step-definitions`
  Cucumber step definitions.
- `tests/bdd/support`
  Cucumber world, hooks, and runtime support.

Useful commands:

- `npm test`
  Run the Chromium UI suite.
- `npm run test:api`
  Run the Chromium API suite.
- `npm run bdd`
  Run the Cucumber suite.
