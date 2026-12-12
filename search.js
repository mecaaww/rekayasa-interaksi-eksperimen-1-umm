export const fields = ['q', 'title', 'author', 'yearFrom', 'yearTo', 'program', 'type'];
export const normalize = value => String(value || '').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
export function cleanCriteria(input = {}) {
  return Object.fromEntries(fields.map(key => [key, String(input[key] || '').trim()]));
}
export function validateCriteria(input) {
  const c = cleanCriteria(input);
  const errors = {};
  for (const key of ['yearFrom', 'yearTo']) {
    if (c[key] && !/^\d{4}$/.test(c[key])) errors[key] = 'Masukkan tahun dengan 4 angka, misalnya 2024.';
  }
  if (!errors.yearFrom && !errors.yearTo && c.yearFrom && c.yearTo && Number(c.yearFrom) > Number(c.yearTo)) {
    errors.yearTo = 'Tahun akhir harus sama atau setelah tahun awal.';
  }
  return errors;
}
export function searchRecords(records, input) {
  const c = cleanCriteria(input);
  if (Object.keys(validateCriteria(c)).length) return [];
  const hasWords = (value, query) => normalize(query).split(' ').filter(Boolean).every(word => normalize(value).includes(word));
  return records.filter(r =>
    hasWords([r.title, r.author, r.program, ...r.keywords].join(' '), c.q) &&
    hasWords(r.title, c.title) && hasWords(r.author, c.author) &&
    (!c.program || r.program === c.program) && (!c.type || r.type === c.type) &&
    (!c.yearFrom || r.year >= Number(c.yearFrom)) && (!c.yearTo || r.year <= Number(c.yearTo))
  ).sort((a, b) => b.year - a.year || a.title.localeCompare(b.title, 'id'));
}
export function queryString(input) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(cleanCriteria(input))) if (value) params.set(key, value);
  return params.toString();
}
export function readRoute(hash) {
  const [path, query = ''] = hash.replace(/^#/, '').split('?');
  return { path: path || '/', criteria: cleanCriteria(Object.fromEntries(new URLSearchParams(query))) };
}
