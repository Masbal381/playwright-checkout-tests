# playwright-checkout-tests
Playwright tests for login, cart and checkout totals on a demo shop
# Playwright Checkout Tests

End-to-end tests for [saucedemo.com](https://www.saucedemo.com), a public demo shop made for test practice.

The goal is to test the business rules, not just that pages load:

- **Money flow:** item total equals the sum of item prices, tax is 8% of the item total, and the grand total equals item total plus tax
- **Access control:** locked out users, wrong passwords, empty fields, and opening a protected page without logging in
- **Cart state:** the cart badge stays correct when items are added and removed, and the cart is empty after a completed order
- **Validation:** checkout cannot continue without required fields
- **Sorting:** "price low to high" actually returns prices in ascending order

Tests run automatically on every push with GitHub Actions. The HTML report is saved as a build artifact.

## Run locally

```bash
npm install
npx playwright install chromium
npx playwright test
npx playwright show-report
```

Built with Playwright and TypeScript.
