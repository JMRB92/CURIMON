// Temporary preview-only test grant. Never import this module from the main site.
export const PREVIEW_PROMO_COINS=1000000;
export const PREVIEW_PROMO_CHECKSUM='96a332de5d0dbd203b9f4a7f6ba4696c8bfd759cfd1edcd9ed6fbc1f5e1c07d0';
export async function validPreviewPromo(code,account){
 const guess=String(code??'').trim();
 if(!/^[0-9]{8}$/.test(guess)||!account?.verified||!account.email||!globalThis.crypto?.subtle)return false;
 const bytes=new TextEncoder().encode('CURIMON preview promo v1\n'+account.email.trim().toLowerCase()+'\n'+guess);
 const out=await globalThis.crypto.subtle.digest('SHA-256',bytes);
 return Array.from(new Uint8Array(out),value=>value.toString(16).padStart(2,'0')).join('')===PREVIEW_PROMO_CHECKSUM;
}
