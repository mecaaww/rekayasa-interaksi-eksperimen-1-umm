import test from 'node:test';
import assert from 'node:assert/strict';
import { records } from '../dist/data.js';
import { cleanCriteria, searchRecords, validateCriteria, queryString, readRoute } from '../dist/search.js';

test('Pencarian kosong menampilkan seluruh koleksi dengan tahun terbaru lebih dulu', () => {
  const found = searchRecords(records, {});
  assert.equal(found.length, 12);
  assert.ok(found.every((r,i) => i === 0 || r.year <= found[i-1].year));
});
test('Kata kunci tidak peka huruf besar dan spasi berlebih', () => {
  assert.equal(searchRecords(records, {q:'  USABILITY  '}).length, 4);
  assert.equal(searchRecords(records, {q:'sistem   informasi'}).length, 2);
});
test('Pencarian menjangkau nama penulis dan topik', () => {
  assert.deepEqual(searchRecords(records, {q:'Nadia'}).map(r => r.id), ['demo-01','demo-08']);
  assert.deepEqual(searchRecords(records, {q:'machine learning'}).map(r => r.id), ['demo-06']);
});
test('Pencarian ulang mengganti hasil dan mempertahankan program studi', () => {
  const before = {q:'usability', program:'Informatika'};
  const after = {...before, q:'machine learning'};
  assert.equal(searchRecords(records,before).length,4);
  assert.deepEqual(searchRecords(records,after).map(r=>r.id),['demo-06']);
});
test('Kriteria lanjutan digabung dengan AND dan tahun inklusif', () => {
  const found = searchRecords(records,{author:'Nadia',yearFrom:'2024',yearTo:'2024',program:'Informatika',type:'Artikel',title:'repository'});
  assert.deepEqual(found.map(r=>r.id),['demo-08']);
});
test('Kriteria dapat dilonggarkan kembali', () => {
  const c={q:'usability',yearFrom:'2025'};
  assert.equal(searchRecords(records,c).length,1);
  assert.equal(searchRecords(records,{...c,yearFrom:''}).length,4);
});
test('Tidak ada hasil dikembalikan saat kata kunci tidak cocok', () => {
  assert.equal(searchRecords(records,{q:'xyznotfound987'}).length,0);
});
test('Tahun tidak sah dan rentang terbalik ditolak', () => {
  assert.ok(validateCriteria({yearFrom:'abc'}).yearFrom);
  assert.ok(validateCriteria({yearTo:'25'}).yearTo);
  assert.ok(validateCriteria({yearFrom:'2025',yearTo:'2023'}).yearTo);
  assert.deepEqual(validateCriteria({yearFrom:'2024',yearTo:'2024'}),{});
});
test('Kriteria tetap utuh ketika masuk hasil, detail, dan kembali', () => {
  const input = {q:'A&B <test>',author:'Nadia',yearFrom:'2024',type:'Artikel'};
  const query=queryString(input);
  assert.deepEqual(readRoute('#/hasil?'+query).criteria,cleanCriteria(input));
  assert.deepEqual(readRoute('#/karya/demo-08?'+query).criteria,cleanCriteria(input));
});
test('Parameter URL asing tidak menjadi kriteria produk', () => {
  assert.equal('unexpected' in readRoute('#/hasil?unexpected=1&q=usability').criteria,false);
});
