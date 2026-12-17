// Códigos promocionales distribuidos con la aplicación. Añade aquí nuevos códigos
// sin modificar la lógica de canje. Los códigos se canjean una sola vez por partida.
export const PROMOTIONAL_CODES = Object.freeze({
  FELIZ2027: Object.freeze({
    title: 'Regalo de Año Nuevo',
    startsAt: null,
    endsAt: null,
    reward: Object.freeze({ coins: 500, items: Object.freeze([]) })
  })
});
