import { test, expect } from '@playwright/test';
import { parameterizedPage } from '../utils/urls';
import fs from 'fs';
import path from 'path';
import { parse } from 'csv-parse/sync';

type Coupon = {
  code: string;
  expected: string;
};

const records = parse(
 fs.readFileSync(path.join(__dirname, '../test-data/coupons.csv')),
  {
    columns: true,
    skip_empty_lines: true,
  }
) as Coupon[];

for (const rec of records) {
  test(`coupon ${rec.code}`, async ({ page }) => {
    await page.goto(parameterizedPage());
    await page.getByTestId('coupon-code').fill(rec.code);
    await page.getByTestId('coupon-apply').click();

    await expect(page.getByTestId('coupon-result'))
      .toHaveText(rec.expected);
  });
}
