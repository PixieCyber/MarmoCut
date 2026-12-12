import assert from 'node:assert/strict';
import { duplicarProjeto, normalizarProjeto, novoProjeto, projetoExemplo } from '../src/projects.js';
import { comNovosIds, gerarBackup, lerBackup } from '../src/backup.js';
import { lerPecasCsv } from '../src/importCsv.js';

// --- projetos ---
const ex = projetoExemplo();
assert.equal(ex.pieces.length, 6);
assert.equal(novoProjeto().pieces.length, 0);

const copia = duplicarProjeto(ex);
assert.notEqual(copia.id, ex.id);
assert.equal(copia.nome, 'Projeto de exemplo (cópia)');
assert.notEqual(copia.pieces[0].id, ex.pieces[0].id);
copia.pieces[0].width = 1;
assert.notEqual(ex.pieces[0].width, 1, 'a cópia não pode alterar o original');

// --- normalização de dados ruins ---
assert.equal(normalizarProjeto(null), null);
assert.equal(normalizarProjeto('texto'), null);
const lixo = normalizarProjeto({ nome: 5, config: { largura: 'abc', preco: '500' }, pieces: [null, { width: '40' }], algoritmo: 'xyz' });
assert.equal(lixo.nome, 'Projeto sem nome');
assert.equal(lixo.config.largura, 300);
assert.equal(lixo.config.preco, 500);
assert.equal(lixo.pieces.length, 1);
assert.equal(lixo.pieces[0].width, 40);
assert.equal(lixo.pieces[0].rotate, true);
assert.equal(lixo.algoritmo, 'auto');

// --- backup ---
const texto = gerarBackup([ex]);
const lidos = lerBackup(texto);
assert.equal(lidos.length, 1);
assert.deepEqual(lidos[0].pieces, ex.pieces);
assert.throws(() => lerBackup('isto não é json'), /backup válido/);
assert.throws(() => lerBackup('{"app":"outro","projetos":[]}'), /backup válido/);
assert.throws(() => lerBackup(JSON.stringify({ app: 'marmocut', projetos: [] })), /nenhum projeto/);
const novos = comNovosIds(lidos);
assert.notEqual(novos[0].id, lidos[0].id);
assert.equal(novos[0].nome, lidos[0].nome);

// --- CSV ---
let r = lerPecasCsv('Nome;Largura;Altura;Quantidade;Girar\nBancada;240,5;62;1;não\nSoleira;100;15;4;sim\n');
assert.equal(r.erros.length, 0);
assert.equal(r.pecas.length, 2);
assert.equal(r.pecas[0].width, 240.5);
assert.equal(r.pecas[0].rotate, false);
assert.equal(r.pecas[1].qty, 4);
assert.equal(r.pecas[1].rotate, true);

r = lerPecasCsv('﻿A,10.5,20,2\r\nB,30,40,1');
assert.equal(r.pecas.length, 2);
assert.equal(r.pecas[0].width, 10.5);

r = lerPecasCsv('Ilha;180;90\nRuim;abc;10;1\nZero;0;5;1\nQtd;10;10;1,5');
assert.equal(r.pecas.length, 1);
assert.equal(r.pecas[0].qty, 1);
assert.equal(r.erros.length, 3);

assert.equal(lerPecasCsv('').erros.length, 1);

// nome entre aspas com vírgula e com ponto e vírgula dentro
r = lerPecasCsv('Nome,Largura,Altura,Quantidade\n"Bancada, cozinha",240,62,1\n"Pia; ilha",100,50,2');
assert.equal(r.erros.length, 0);
assert.equal(r.pecas.length, 2);
assert.equal(r.pecas[0].label, 'Bancada, cozinha');
assert.equal(r.pecas[1].label, 'Pia; ilha');
assert.equal(r.pecas[1].qty, 2);

// aspas duplas dentro do nome e decimal com vírgula entre aspas
r = lerPecasCsv('"Tampo ""grande""","240,5",60,1');
assert.equal(r.pecas[0].label, 'Tampo "grande"');
assert.equal(r.pecas[0].width, 240.5);

// separador detectado por várias linhas: vírgula dentro de aspas no cabeçalho não engana
r = lerPecasCsv('"Peça, nome";Largura;Altura\nA;10;20\nB;30;40');
assert.equal(r.pecas.length, 2);

// quebra de linha dentro das aspas e tabulação
r = lerPecasCsv('"Linha1\nLinha2";10;20');
assert.equal(r.pecas[0].label, 'Linha1\nLinha2');
r = lerPecasCsv('A\t10\t20\t3');
assert.equal(r.pecas[0].qty, 3);

console.log('Testes de projetos, backup e CSV passaram.');
