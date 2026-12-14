import {
  parameterizedTest as test,
  expect,
  loadCoupons
} from '../fixture/parameterized-fixtures';

const coupons = loadCoupons();

for (const { code, expected } of coupons) {

  test(`coupon ${code}`, async ({ parameterizedPage }) => {

    await parameterizedPage.navigate();
    await parameterizedPage.applyCoupon(code);

    await expect(parameterizedPage.couponResult)
      .toHaveText(expected);
  });
}