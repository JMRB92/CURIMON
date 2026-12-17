import test from 'node:test';
import assert from 'node:assert/strict';
import {furniture,clothing,roomThemes,roomThemeUnlocked} from '../js/customization.js';
import {items} from '../js/catalog.js';
const unique = values => new Set(values).size === values.length;

test('La ampliación incorpora exactamente 20 muebles y 20 prendas nuevas', () => {
  assert.equal(furniture.length, 62);
  assert.equal(clothing.length, 62);
  assert.equal(unique(furniture.map(x => x[0])), true);
  assert.equal(unique(clothing.map(x => x[0])), true);
  assert.equal(unique(furniture.map(x => x[1])), true);
  assert.equal(unique(clothing.map(x => x[1])), true);
});

test('El catálogo final no introduce IDs ni nombres duplicados', () => {
  const additions = [...furniture.slice(42), ...clothing.slice(42)];
  const ids = additions.map(x => x[0]);
  const names = additions.map(x => x[1].normalize('NFKC').toLocaleLowerCase('es'));
  assert.equal(unique(ids), true);
  assert.equal(unique(names), true);
  for (const id of ids) assert.equal(items.filter(x => x.id === id).length, 1, id);
  for (const name of names) {
    assert.equal(items.filter(x => x.name.normalize('NFKC').toLocaleLowerCase('es') === name).length, 1, name);
  }
});

test('Los seis temas nuevos combinan niveles y logros sin alterar los anteriores', () => {
  assert.equal(roomThemes.length, 18);
  assert.deepEqual(roomThemes.slice(0,6).map(x => x.id), ['forest','ocean','space','desert','city','museum']);
  assert.deepEqual(roomThemes.slice(-6).map(x => x.level), [25,30,35,40,45,50]);
  const [castle,tropical,future,underwater,candy,magic] = roomThemes.slice(-6);
  assert.equal(roomThemeUnlocked(castle,25,{}), true);
  assert.equal(roomThemeUnlocked(tropical,30,{worldVisits:2}), false);
  assert.equal(roomThemeUnlocked(tropical,30,{worldVisits:3}), true);
  assert.equal(roomThemeUnlocked(future,35,{games:25}), true);
  assert.equal(roomThemeUnlocked(underwater,40,{discoveries:99}), false);
  assert.equal(roomThemeUnlocked(underwater,40,{discoveries:100}), true);
  assert.equal(roomThemeUnlocked(candy,45,{hatched:5}), true);
  assert.equal(roomThemeUnlocked(magic,50,{bossWins:4}), false);
  assert.equal(roomThemeUnlocked(magic,50,{bossWins:5}), true);
  assert.equal(roomThemeUnlocked(magic,49,{bossWins:99}), false);
});
