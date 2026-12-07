
import { test, expect } from '@playwright/test';
import { parameterizedPage } from '../utils/urls';
import fs from 'fs';
import path from 'path';
import { parse } from 'csv-parse/sync';

type Coupon = {
  code: string;
  expected: string;
};

const coupons = parse<Coupon>(
  fs.readFileSync(
    path.join(__dirname, '../test-data/coupons.csv'),
    'utf-8'
  ),
  {
    columns: true,
    skip_empty_lines: true,
    trim: true,
  }
);

for (const { code, expected } of coupons) {
  test(`coupon ${code}`, async ({ page }) => {
    await page.goto(parameterizedPage());

    await page.getByTestId('coupon-code').fill(code);
    await page.getByTestId('coupon-apply').click();

    await expect(page.getByTestId('coupon-result'))
      .toHaveText(expected);
  });
}
