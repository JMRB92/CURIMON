export const PROMO_CODES = Object.freeze({
  FELIZ2027: Object.freeze({id:'FELIZ2027',coins:500})
});
export const normalizePromoCode = value => String(value ?? '').trim().toUpperCase();
export const promoFor = value => PROMO_CODES[normalizePromoCode(value)] || null;
