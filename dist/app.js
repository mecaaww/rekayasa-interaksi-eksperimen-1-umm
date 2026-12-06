import { records } from './data.js';
import { cleanCriteria, searchRecords, validateCriteria, queryString, readRoute } from './search.js';

const main = document.getElementById('main');
const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icon = (name, size = 20) => {
  const paths = { search: '<circle cx="10.8" cy="10.8" r="6.7"/><path d="m16 16 4.5 4.5"/>', book: '<path d="M12 5c-3-2-7-2-10-1v15c4-1 7 0 10 2 3-2 6-3 10-2V4c-3-1-7-1-10 1zm0 0v16"/>', arrow: '<path d="M5 12h14m-6-6 6 6-6 6"/>', filter: '<path d="M4 7h16M4 17h16"/><circle cx="9" cy="7" r="2" fill="currentColor"/><circle cx="15" cy="17" r="2" fill="currentColor"/>', back: '<path d="M19 12H5m6-6-6 6 6 6"/>', info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10v1"/>', file: '<path d="M14 3H5v18h14V8zm0 0v5h5M8 12h8M8 16h6"/>' };
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.book}</svg>`;
};
const url = (path, criteria = {}) => `#${path}${queryString(criteria) ? '?' + queryString(criteria) : ''}`;
function navigate(path, criteria) {
  const next = url(path, criteria);
  if (location.hash === next) render(); else location.hash = next;
}
const labelMap = { q: 'Kata kunci', title: 'Judul', author: 'Penulis', yearFrom: 'Dari tahun', yearTo: 'Sampai tahun', program: 'Program studi', type: 'Jenis karya' };
function summary(c) {
  const active = Object.entries(c).filter(([, v]) => v);
  return active.length ? active.map(([key, value]) => `<span class="criterion"><span>${labelMap[key]}:</span> ${escape(value)}</span>`).join('') : '<span class="muted">Semua koleksi · tanpa kriteria tambahan</span>';
}
function searchForm(c = {}, home = false) {
  return `<form id="search-form" class="search-form"><label for="keyword">Kata kunci</label><div class="search-control">${icon('search', 23)}<input id="keyword" name="q" type="search" value="${escape(c.q || '')}" placeholder="Cari judul, penulis, atau topik penelitian" autocomplete="off" aria-describedby="search-hint"><button class="button primary" type="submit">Cari ${icon('arrow', 18)}</button></div><div class="search-support"><span id="search-hint">${home ? 'Contoh: usability, sistem informasi, atau literasi digital.' : 'Ganti kata kunci untuk mencari ulang. Kriteria lainnya tetap digunakan.'}</span>${home ? `<a href="#/lanjutan">Advanced Search ${icon('arrow', 15)}</a>` : ''}</div></form>`;
}
function recordCard(r, c) {
  return `<article class="record"><div class="record-icon">${icon('file', 23)}</div><div class="record-content"><div class="record-meta"><span>${escape(r.type)}</span><span>${r.year}</span><span>${escape(r.program)}</span></div><h3><a href="${escape(url('/karya/' + r.id, c))}">${escape(r.title)}</a></h3><p class="author">${escape(r.author)}</p><div class="record-bottom"><div class="tags">${r.keywords.slice(0, 2).map(k => `<span>${escape(k)}</span>`).join('')}</div><a class="detail-link" href="${escape(url('/karya/' + r.id, c))}">Lihat detail ${icon('arrow', 16)}</a></div></div></article>`;
}
function homePage() {
  return `<section class="hero"><div class="container hero-inner"><div class="eyebrow"><span></span> RUANG TEMU ILMU DAN GAGASAN</div><h1>Referensi untuk<br><em>langkah berikutnya.</em></h1><p class="hero-description">Telusuri karya ilmiah, temukan perspektif baru,<br class="desktop-break"> dan mulai perjalanan risetmu di sini.</p><div class="home-search">${searchForm({}, true)}</div><div class="hero-bottom"><span>${icon('book', 18)} Skripsi, tesis, dan artikel ilmiah</span><a href="#/hasil">Jelajahi semua koleksi ${icon('arrow', 17)}</a></div></div><div class="hero-art" aria-hidden="true"><div class="orbit orbit-one"></div><div class="orbit orbit-two"></div><div class="art-book book-one"></div><div class="art-book book-two"></div><div class="art-book book-three"></div><span class="art-caption">PENGETAHUAN<br>TERUS BERTUMBUH.</span></div></section><section class="container collection-section"><div class="section-heading"><div><div class="eyebrow">JELAJAHI KOLEKSI</div><h2>Mulai dari bidangmu</h2></div><p>Pilih bidang untuk menemukan referensi yang relevan.</p></div><div class="discipline-grid">${[['Informatika','01','Sistem, teknologi, dan pengalaman pengguna'],['Ilmu Komunikasi','02','Media, komunikasi, dan masyarakat'],['Pendidikan Bahasa Indonesia','03','Bahasa, literasi, dan pembelajaran']].map(([program, num, description]) => `<a class="discipline" href="${escape(url('/hasil', {program}))}"><span class="discipline-number">${num}</span><h3>${program}</h3><p>${description}</p><span class="discipline-arrow">${icon('arrow', 21)}</span></a>`).join('')}</div><div class="demo-note">${icon('info', 17)} <span>Koleksi pada prototipe ini berisi ${records.length} karya fiktif untuk mencoba alur pencarian.</span></div></section>`;
}
function dashboardPage() {
  const github = 'https://github.com/mecaaww/rekayasa-interaksi-eksperimen-1-umm/blob/main';
  const programCount = new Set(records.map(record => record.program)).size;
  const years = records.map(record => record.year);
  const firstYear = Math.min(...years);
  const lastYear = Math.max(...years);
  const period = !years.length ? 'Belum ada' : firstYear === lastYear ? firstYear : `${firstYear}–${lastYear}`;
  const byType = new Map();
  for (const record of records) {
    byType.set(record.type, (byType.get(record.type) || 0) + 1);
  }
  const typeList = [...byType].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'id'));
  return `
    <section class="dashboard-banner">
      <div class="container dashboard-intro">
        <p class="dashboard-context">Eksperimen 1 · PRD Only</p>
        <div class="dashboard-heading">
          <div><h1>Dashboard</h1><p>Jelajahi koleksi contoh dan buka dokumentasi eksperimen.</p></div>
          <div class="dashboard-actions">
            <a class="button primary" href="#/hasil">Lihat koleksi</a>
            <a class="button secondary" href="#/lanjutan">Advanced Search</a>
          </div>
        </div>
        <dl class="dashboard-stats">
          <div><dt>Karya contoh</dt><dd>${records.length}</dd></div>
          <div><dt>Program studi</dt><dd>${programCount}</dd></div>
          <div><dt>Tahun terbit</dt><dd>${period}</dd></div>
        </dl>
      </div>
    </section>
    <div class="container dashboard-content">
      <section class="dashboard-panel" aria-labelledby="dashboard-types">
        <h2 id="dashboard-types">Koleksi per jenis</h2>
        <p>Pilih jenis karya untuk melihat hasilnya.</p>
        <ul class="dashboard-types">
          ${typeList.map(([type, count]) => `
            <li>
              <a href="${escape(url('/hasil', { type }))}" class="dashboard-type">
                <span>${escape(type)}</span><span>${count} karya</span>
                <span class="dashboard-track" aria-hidden="true">
                  <span style="width:${100 * count / records.length}%"></span>
                </span>
              </a>
            </li>`).join('')}
        </ul>
      </section>
      <section class="dashboard-panel" aria-labelledby="dashboard-docs">
        <h2 id="dashboard-docs">Dokumen masukan</h2>
        <p>Satu PRD menjadi acuan kebutuhan Eksperimen 1.</p>
        <ul class="dashboard-docs">
          <li>
            <a class="dashboard-document" href="${github}/PRD.md">
              <span><strong>PRD.md</strong><span>Kebutuhan pengguna, cakupan, dan kriteria penerimaan.</span></span>
              <span class="dashboard-source">GitHub</span>
            </a>
          </li>
        </ul>
        <div class="dashboard-related">
          <a href="${github}/catatan/PROMPT-DAN-ITERASI.md">Change log</a>
          <a href="${github}/catatan/HASIL-EKSPERIMEN.md">Hasil pengujian</a>
        </div>
      </section>
    </div>`;
}
function resultsPage(c) {
  const results = searchRecords(records, c);
  return `<section class="search-band"><div class="container"><div class="breadcrumb"><a href="#/">Beranda</a><span>/</span><span>Hasil pencarian</span></div>${searchForm(c)}</div></section><div class="container results-layout"><aside class="results-aside"><div class="aside-label">PENCARIAN ANDA</div><h2>Temukan yang<br>lebih relevan.</h2><p>Persempit hasil dengan judul, penulis, tahun, atau program studi.</p><a class="button secondary" href="${escape(url('/lanjutan', c))}">${icon('filter', 18)} Advanced Search</a><div class="aside-note">${icon('info', 18)}<p>Kamu bisa mengganti kata kunci langsung di halaman ini.</p></div></aside><section class="results-main" aria-labelledby="results-heading"><div class="results-heading"><div><div class="eyebrow">KOLEKSI ILMIAH</div><h1 id="results-heading">${results.length} hasil ditemukan</h1></div><span class="sort-note">Tahun terbaru lebih dulu</span></div><div class="criteria-box"><div class="criteria-header"><strong>Kriteria aktif</strong><a href="${escape(url('/lanjutan', c))}">Ubah kriteria</a></div><div class="criteria-list">${summary(c)}</div>${Object.values(c).some(Boolean) ? '<a class="clear-link" href="#/hasil">Hapus semua kriteria</a>' : ''}</div>${results.length ? `<div class="records">${results.map(r => recordCard(r, c)).join('')}</div><div class="results-end">Menampilkan ${results.length} dari ${results.length} hasil · Data contoh</div>` : `<div class="empty-state"><div class="empty-icon">${icon('search', 32)}</div><h2>Belum ada karya yang sesuai</h2><p>Coba kata kunci yang lebih umum, periksa ejaan,<br>atau kurangi kriteria pencarian.</p><div class="empty-actions"><a class="button primary" href="${escape(url('/lanjutan', c))}">Ubah kriteria</a><a class="button secondary" href="#/hasil">Lihat semua koleksi</a></div></div>`}</section></div>`;
}
function textField(name, title, description, example, value, numeric = false) {
  return `<div class="field"><label for="${name}">${title} <span>Opsional</span></label><p id="${name}-hint">${description} Contoh: ${example}.</p><input id="${name}" name="${name}" type="text" ${numeric ? 'inputmode="numeric" maxlength="4"' : ''} value="${escape(value || '')}" aria-describedby="${name}-hint ${name}-error"><div class="field-error" id="${name}-error"></div></div>`;
}
function selectField(name, title, description, values, selected) {
  const options = selected && !values.includes(selected) ? [selected, ...values] : values;
  return `<div class="field"><label for="${name}">${title} <span>Opsional</span></label><p id="${name}-hint">${description}</p><select id="${name}" name="${name}" aria-describedby="${name}-hint"><option value="">Semua ${title.toLowerCase()}</option>${options.map(v => `<option value="${escape(v)}" ${v === selected ? 'selected' : ''}>${escape(v)}</option>`).join('')}</select></div>`;
}
function advancedPage(c) {
  return `<div class="container advanced-container"><div class="breadcrumb"><a href="#/">Beranda</a><span>/</span><a href="${escape(url('/hasil', c))}">Hasil pencarian</a><span>/</span><span>Advanced Search</span></div><div class="advanced-layout"><div class="advanced-intro"><div class="eyebrow">ADVANCED SEARCH</div><h1>Lebih spesifik.<br><em>Lebih relevan.</em></h1><p>Sesuaikan kriteria untuk menemukan referensi yang kamu butuhkan.</p><div class="explanation">${icon('info', 20)}<div><strong>Tidak perlu mengisi semuanya.</strong><p>Semua kolom bersifat opsional. Isi yang kamu ketahui. Karya harus sesuai dengan seluruh kriteria yang diisi.</p></div></div><a class="back-link" href="${escape(url('/hasil', c))}">${icon('back', 17)} Kembali ke hasil</a></div><form id="advanced-form" class="advanced-form" novalidate><h2>Atur kriteria pencarian</h2><p class="form-description">Petunjuk akan tetap terlihat saat kamu mengisi kolom.</p>${textField('q','Kata kunci','Mencari pada judul, penulis, program studi, dan topik.','usability',c.q)}${textField('title','Judul karya','Masukkan bagian judul karya yang kamu ingat.','sistem informasi',c.title)}${textField('author','Penulis','Masukkan nama lengkap atau sebagian nama penulis.','Nadia',c.author)}<div class="field-grid">${textField('yearFrom','Tahun awal','Batas tahun terbit paling awal.','2023',c.yearFrom,true)}${textField('yearTo','Tahun akhir','Batas tahun terbit paling akhir.','2025',c.yearTo,true)}</div><div class="field-grid">${selectField('program','Program studi','Pilih bidang karya. Contoh: Informatika.',[...new Set(records.map(r => r.program))].sort(),c.program)}${selectField('type','Jenis karya','Pilih kategori karya. Contoh: Skripsi.',['Skripsi','Tesis','Artikel'],c.type)}</div><div id="form-error" class="form-error" role="alert"></div><div class="form-actions"><button type="button" id="reset-criteria" class="button secondary">Kosongkan isian</button><button type="submit" class="button primary">Terapkan pencarian ${icon('arrow', 18)}</button></div></form></div></div>`;
}
function detailPage(id, c) {
  const r = records.find(record => record.id === id);
  if (!r) return `<div class="container not-found"><h1>Karya tidak ditemukan</h1><p>Tautan ini tidak tersedia dalam koleksi contoh.</p><a class="button primary" href="${escape(url('/hasil', c))}">Kembali ke hasil</a></div>`;
  return `<div class="container detail-container"><div class="breadcrumb"><a href="#/">Beranda</a><span>/</span><a href="${escape(url('/hasil', c))}">Hasil pencarian</a><span>/</span><span>Detail karya</span></div><a class="back-link" href="${escape(url('/hasil', c))}">${icon('back', 17)} Kembali ke hasil pencarian</a><div class="detail-layout"><article class="detail-article"><div class="eyebrow">${escape(r.type)} · ${r.year}</div><h1>${escape(r.title)}</h1><p class="detail-author">${escape(r.author)}</p><div class="detail-divider"></div><h2>Abstrak</h2><p class="abstract">${escape(r.abstract)}</p><h2>Kata kunci</h2><div class="tags detail-tags">${r.keywords.map(k => `<span>${escape(k)}</span>`).join('')}</div><div class="demo-note">${icon('info', 18)} <span>Ini karya fiktif untuk eksperimen. Berkas karya asli tidak tersedia pada prototipe.</span></div></article><aside class="metadata-card"><div class="metadata-icon">${icon('book', 30)}</div><h2>Informasi karya</h2><dl><dt>Penulis</dt><dd>${escape(r.author)}</dd><dt>Tahun terbit</dt><dd>${r.year}</dd><dt>Program studi</dt><dd>${escape(r.program)}</dd><dt>Jenis karya</dt><dd>${escape(r.type)}</dd><dt>Sumber data</dt><dd>Data contoh eksperimen</dd></dl><a class="button secondary" href="${escape(url('/lanjutan', c))}">Advanced Search</a></aside></div></div>`;
}
function render() {
  const { path, criteria } = readRoute(location.hash);
  const page = { '/': 'home', '/dashboard': 'dashboard', '/lanjutan': 'advanced' }[path] || 'results';
  document.querySelectorAll('[data-nav]').forEach(a => {
    if (a.dataset.nav === page) a.setAttribute('aria-current','page'); else a.removeAttribute('aria-current');
  });
  if (path === '/') {
    main.innerHTML = homePage();
  } else if (path === '/dashboard') {
    main.innerHTML = dashboardPage();
  } else if (path === '/lanjutan') {
    main.innerHTML = advancedPage(criteria);
  } else if (path.startsWith('/karya/')) {
    main.innerHTML = detailPage(path.slice(7), criteria);
  } else if (path === '/hasil') {
    main.innerHTML = resultsPage(criteria);
  } else {
    main.innerHTML = '<div class="container not-found"><h1>Halaman tidak ditemukan</h1><a class="button primary" href="#/">Kembali ke beranda</a></div>';
  }
  const title = main.querySelector('h1')?.textContent || 'Repository';
  document.title = `${title} — UMM Repository`;
  document.getElementById('announcement').textContent = path === '/hasil' ? `${searchRecords(records, criteria).length} hasil pencarian ditemukan.` : title;
  document.getElementById('search-form')?.addEventListener('submit', event => {
    event.preventDefault();
    navigate('/hasil', { ...criteria, q: new FormData(event.currentTarget).get('q') });
  });
  const advanced = document.getElementById('advanced-form');
  advanced?.addEventListener('submit', event => {
    event.preventDefault();
    const next = cleanCriteria(Object.fromEntries(new FormData(advanced)));
    const errors = validateCriteria(next);
    advanced.querySelectorAll('.field-error').forEach(el => { el.textContent = ''; });
    advanced.querySelectorAll('[aria-invalid]').forEach(el => el.removeAttribute('aria-invalid'));
    document.getElementById('form-error').textContent = '';
    if (Object.keys(errors).length) {
      for (const [key, message] of Object.entries(errors)) {
        document.getElementById(key + '-error').textContent = message;
        document.getElementById(key).setAttribute('aria-invalid','true');
      }
      document.getElementById('form-error').textContent = 'Periksa kembali tahun yang kamu masukkan.';
      document.getElementById(Object.keys(errors)[0]).focus();
      return;
    }
    navigate('/hasil', next);
  });
  document.getElementById('reset-criteria')?.addEventListener('click', () => {
    advanced.querySelectorAll('input,select').forEach(el => { el.value = ''; el.removeAttribute('aria-invalid'); });
    advanced.querySelectorAll('.field-error,.form-error').forEach(el => { el.textContent = ''; });
    document.getElementById('q').focus();
  });
  window.scrollTo(0,0);
}
window.addEventListener('hashchange', () => { render(); main.focus({preventScroll:true}); });
document.querySelector('.skip-link').addEventListener('click', event => {
  event.preventDefault();
  main.focus();
});
render();
