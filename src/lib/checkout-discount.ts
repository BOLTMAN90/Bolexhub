export const NEW_USER_DISCOUNT_PERCENT = 15;
export const NEW_USER_DISCOUNT_MAX_PURCHASES = 3;

export const getDiscountEligibility = (paidOrdersCount: number) => {
  const remaining = Math.max(0, NEW_USER_DISCOUNT_MAX_PURCHASES - paidOrdersCount);
  const eligible = remaining > 0;
  return { eligible, remaining };
};

export const applyDiscount = (subtotal: number, eligible: boolean) => {
  if (!eligible) {
    return { discountAmount: 0, total: subtotal };
  }

  const discountAmount = Number(
    (subtotal * (NEW_USER_DISCOUNT_PERCENT / 100)).toFixed(2),
  );
  const total = Number((subtotal - discountAmount).toFixed(2));
  return { discountAmount, total };
};
