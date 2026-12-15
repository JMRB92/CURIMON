export const PROMO_CODES = Object.freeze({
  'CURIMON2.0': Object.freeze({id:'CURIMON2_0',coins:500})
});
export const normalizePromoCode = value => String(value ?? '').trim().toUpperCase();
export const promoFor = value => PROMO_CODES[normalizePromoCode(value)] || null;
