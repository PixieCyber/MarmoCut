import assert from 'node:assert/strict';
import fs from 'node:fs';
import { optimize } from '../src/optimizer.js';

// Estes casos fixos são os mesmos do MarmorePro (marmore-src/tests/fixtures/paridade-otimizador.json).
// Se um algoritmo mudar e o outro não, este teste (ou o de lá) falha.
const fixture = JSON.parse(fs.readFileSync(new URL('./paridade-otimizador.json', import.meta.url), 'utf8'));
fixture.casos.forEach((c, i) => {
  const r = optimize(c.entrada);
  assert.deepEqual([r.sheetCount, r.unplaced.length, Math.round(r.utilization * 1e4)], c.esperado, `caso ${i + 1} divergiu do MarmorePro`);
});
console.log(`Paridade com o MarmorePro: ${fixture.casos.length} casos iguais.`);
