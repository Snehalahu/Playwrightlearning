
import { test, expect } from '@playwright/test';
import { ParameterizedPage } from '../pages/ParameterizedPage';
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

    const couponPage = new ParameterizedPage(page);

    await couponPage.navigate();
    await couponPage.applyCoupon(code);

    await expect(couponPage.couponResult)
      .toHaveText(expected);
  });
}
