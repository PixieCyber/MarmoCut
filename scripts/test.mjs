import assert from 'node:assert/strict';
import { optimize, compareAlgorithms, ALGORITMOS } from '../src/optimizer.js';

let seed = 42;
const rnd = () => ((seed = (seed * 1664525 + 1013904223) % 4294967296) / 4294967296);
const ri = (a, b) => Math.floor(a + rnd() * (b - a + 1));

function check(input, res) {
  const { sheet, kerf, trim } = input;
  const total = input.pieces.reduce((a, p) => a + p.qty, 0) - res.unplaced.length;
  let count = 0;
  for (const s of res.sheets) {
    for (const p of s.placed) {
      count++;
      assert.ok(p.x >= trim && p.y >= trim, 'fora da margem (início)');
      assert.ok(p.x + p.w <= sheet.width - trim && p.y + p.h <= sheet.height - trim, 'fora da chapa');
    }
    for (let i = 0; i < s.placed.length; i++) {
      for (let j = i + 1; j < s.placed.length; j++) {
        const a = s.placed[i], b = s.placed[j];
        const dx = Math.max(b.x - (a.x + a.w), a.x - (b.x + b.w));
        const dy = Math.max(b.y - (a.y + a.h), a.y - (b.y + b.h));
        assert.ok(Math.max(dx, dy) >= kerf, `peças sem folga de corte (${a.label} / ${b.label})`);
      }
    }
  }
  assert.equal(count, total, 'nem todas as peças foram posicionadas');
}

// 1) caso simples: 4 peças iguais cabem em 1 chapa
{
  const input = {
    sheet: { width: 3000, height: 1600 }, kerf: 4, trim: 10,
    pieces: [{ id: 'a', label: 'A', width: 1400, height: 700, qty: 4, rotate: false }],
  };
  const r = optimize(input);
  check(input, r);
  assert.equal(r.sheetCount, 1);
}

// 2) peça maior que a chapa vai para "unplaced"
{
  const input = {
    sheet: { width: 3000, height: 1600 }, kerf: 4, trim: 0,
    pieces: [{ id: 'a', label: 'Gigante', width: 3200, height: 500, qty: 1, rotate: false }],
  };
  const r = optimize(input);
  assert.equal(r.unplaced.length, 1);
  assert.equal(r.sheetCount, 0);
}

// 3) rotação só quando permitida
{
  const input = {
    sheet: { width: 3000, height: 1600 }, kerf: 0, trim: 0,
    pieces: [{ id: 'a', label: 'Longa', width: 1500, height: 2900, qty: 1, rotate: false }],
  };
  assert.equal(optimize(input).unplaced.length, 1);
  input.pieces[0].rotate = true;
  const r = optimize(input);
  assert.equal(r.unplaced.length, 0);
  assert.ok(r.sheets[0].placed[0].rotated);
}

// 4) 300 casos aleatórios: sem sobreposição, dentro da chapa, folga do disco respeitada
for (let t = 0; t < 300; t++) {
  const input = {
    sheet: { width: ri(2400, 3200), height: ri(1200, 1800) },
    kerf: ri(0, 6), trim: ri(0, 20),
    pieces: Array.from({ length: ri(1, 12) }, (_, i) => ({
      id: 'p' + i, label: 'P' + i, width: ri(50, 2000), height: ri(50, 1000), qty: ri(1, 4), rotate: rnd() > 0.5,
    })),
  };
  const r = optimize(input);
  check(input, r);
}

// 5) algoritmos: 'auto' nunca usa mais chapas que um algoritmo isolado; cada um gera planos válidos
for (let t = 0; t < 100; t++) {
  const input = {
    sheet: { width: ri(2400, 3200), height: ri(1200, 1800) },
    kerf: ri(0, 6), trim: ri(0, 20),
    pieces: Array.from({ length: ri(1, 10) }, (_, i) => ({
      id: 'p' + i, label: 'P' + i, width: ri(50, 2000), height: ri(50, 1000), qty: ri(1, 4), rotate: rnd() > 0.5,
    })),
  };
  const auto = optimize({ ...input, algorithm: 'auto' });
  for (const id of Object.keys(ALGORITMOS)) {
    const r = optimize({ ...input, algorithm: id });
    check(input, r);
    assert.equal(r.algorithm, id);
    assert.ok(auto.sheetCount <= r.sheetCount, `auto usou mais chapas que ${id}`);
  }
}

// 6) compareAlgorithms devolve um resumo por algoritmo e marca exatamente um melhor
{
  const input = {
    sheet: { width: 3000, height: 1600 }, kerf: 4, trim: 10,
    pieces: [
      { id: 'a', label: 'A', width: 1400, height: 700, qty: 3, rotate: true },
      { id: 'b', label: 'B', width: 900, height: 500, qty: 4, rotate: true },
    ],
  };
  const rows = compareAlgorithms(input);
  assert.equal(rows.length, Object.keys(ALGORITMOS).length - 1);
  assert.equal(rows.filter((r) => r.best).length, 1);
}

// 7) algoritmo desconhecido cai em 'auto'
{
  const input = {
    sheet: { width: 3000, height: 1600 }, kerf: 4, trim: 0,
    pieces: [{ id: 'a', label: 'A', width: 500, height: 500, qty: 2, rotate: false }],
  };
  assert.equal(optimize({ ...input, algorithm: 'inexistente' }).algorithm, 'auto');
}

console.log('Todos os testes passaram.');