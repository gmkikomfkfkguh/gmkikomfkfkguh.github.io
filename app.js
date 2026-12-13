/* Portal GMKI Komisariat FK-FKG Unhas
   Isi website diambil dari Google Sheets (lihat config.js).
   Jika belum disambungkan, website menampilkan DATA CONTOH di bawah. */
{
const CFG = window.PORTAL_CONFIG || {};
const TABS = ["Pengaturan", "Pengumuman", "Agenda", "Pengurus", "Proker", "Dokumen", "Galeri", "Kas", "StatusSurat"];
const BLN = ["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"];
const BL3 = ["Jan","Feb","Mar","Apr","Mei","Jun","Jul","Agu","Sep","Okt","Nov","Des"];
const HARI = ["Minggu","Senin","Selasa","Rabu","Kamis","Jumat","Sabtu"];
const STATUS = ["Berjalan","Rencana","Selesai","Batal"];
const STC = {Berjalan:"var(--blue)",Rencana:"var(--gray)",Selesai:"var(--green)",Batal:"var(--red)"};

/* ---------- DATA CONTOH (dipakai sampai Google Sheets tersambung) ---------- */
const B1 = "Organisasi dan Komunikasi", B2 = "Pendidikan Kader dan Kerohanian", B3 = "Aksi dan Pelayanan";
const DEMO = {
  Pengaturan: [
    ["nama_singkat","GMKI Komisariat FK-FKG Unhas"],
    ["nama_lengkap","Gerakan Mahasiswa Kristen Indonesia Cabang Makassar Komisariat Fakultas Kedokteran dan Fakultas Kedokteran Gigi Universitas Hasanuddin"],
    ["cabang","Cabang Makassar"],
    ["periode","2026-2027"],
    ["deskripsi","Wadah persekutuan, pembinaan, dan pelayanan mahasiswa Kristen di Fakultas Kedokteran, Fakultas Kedokteran Gigi, dan Keperawatan Universitas Hasanuddin sejak 1958."],
    ["sejarah","Komisariat FK-FKG Unhas berdiri pada tahun 1958 dengan nama Komisariat Kedokteran Unhas, dengan Marie Soumahu sebagai komisaris pertama. Sebagai bagian dari GMKI Cabang Makassar, komisariat membina dan melayani mahasiswa Kristen di Fakultas Kedokteran, Fakultas Kedokteran Gigi, dan Keperawatan Unhas dalam semangat Tri Panggilan Gereja (bersekutu, bersaksi, melayani) di Tri Medan Pelayanan (perguruan tinggi, gereja, dan masyarakat).\nKomisariat tercatat dua kali mengalami masa vakum, dan kepengurusan sempat dikosongkan pada 2020–2023 di masa pandemi. Berkat dedikasi para senior dan anggota, komisariat selalu bangkit kembali, dan alumninya kini melayani di berbagai daerah sebagai dokter, dokter gigi, dokter hewan, perawat, fisioterapis, dokter spesialis, hingga profesor."],
    ["visi","Komisariat yang bertumbuh dalam iman, ilmu, dan pengabdian di lingkungan FK-FKG Unhas."],
    ["misi","Membina kehidupan rohani anggota lewat ibadah dan kelompok marga; Mengembangkan kapasitas akademik dan kepemimpinan kader; Melayani kampus dan masyarakat melalui aksi dan pelayanan kesehatan"],
    ["alamat","Makassar, Sulawesi Selatan"],
    ["email","gmkikomfkfkgunhas@gmail.com"],
    ["whatsapp","0812-4821-3550"],
    ["instagram",""],
    ["logo",""],
    ["link_daftar_anggota","https://gmki.or.id/register"],
    ["link_form_surat",""],
    ["link_kalender",""],
    ["link_area_pengurus",""],
    ["saldo_awal_kas","2426230"],
    ["rekening_bank","Nama bank"],
    ["rekening_nomor","0000 0000 0000"],
    ["rekening_atas_nama","Nama Bendahara"],
    ["wa_bendahara","0812-0000-0000"],
  ],
  Pengumuman: [
    {tanggal:"2026-12-12",kategori:"Pengumuman",judul:"Pendaftaran calon pengurus Masa Bakti 2026-2027 dibuka",isi:"Komisariat FK-FKG Unhas membuka pendaftaran calon pengurus Masa Bakti 2026-2027. Pendaftaran terbuka bagi mahasiswa angkatan 2024 dan 2025 dari program studi di lingkup FK-FKG Unhas yang sudah mengikuti Masa Perkenalan GMKI. Ada delapan departemen yang bisa dipilih: Organisasi, Komunikasi, Pendidikan Kader, Kerohanian, Aksi, Pelayanan, serta dua departemen baru, yaitu Humas & Dana dan Logistik. Daftar melalui formulir pada tautan di bawah.",gambar:"",tautan:"https://forms.gle/uYLdndJEUgvHDLJj6"},
    {tanggal:"2026-10-25",kategori:"Berita",judul:"Bina Kasih 2026 mempertemukan mahasiswa baru, dosen, dan alumni",isi:"Bina Kasih Komisariat FK-FKG Unhas terlaksana pada 24–25 Oktober 2026. Kegiatan ini memperkenalkan GMKI kepada mahasiswa baru Kristen FK-FKG sekaligus mempererat hubungan dengan dosen, tenaga kependidikan, alumni, dan anggota melalui materi, ramah tamah, dan permainan bersama.",gambar:"",tautan:""},
    {tanggal:"2026-06-27",kategori:"Berita",judul:"Bakti Sosial di Toraja Utara melayani 500 warga",isi:"Bakti Sosial Komisariat FK-FKG Unhas dilaksanakan pada 26–27 Juni 2026 di Kabupaten Toraja Utara. Pemeriksaan kesehatan gratis menjangkau 300 warga Kelurahan Pasang dan 200 warga Kelurahan Nanggala, dengan melibatkan pengurus, anggota, dan alumni.",gambar:"",tautan:""},
    {tanggal:"2026-04-26",kategori:"Berita",judul:"Aksi Kasih bersama PMK FK-FKG di Malino",isi:"Dalam kegiatan Aksi Kasih yang dilaksanakan bersama PMK FK-FKG pada 26 April 2026, komisariat memberikan pemeriksaan kesehatan gratis dan melayani 30 warga.",gambar:"",tautan:""},
  ],
  Agenda: [
    {tanggal:"2026-02-04",waktu:"",kegiatan:"GMKI Goes To School",tempat:"SMA Kristen Barana'",kategori:"Pelayanan",keterangan:"Perkenalan GMKI dan penyuluhan kesehatan untuk siswa"},
    {tanggal:"2026-04-20",waktu:"",kegiatan:"Training skill klinis (sesi 1)",tempat:"",kategori:"Pelatihan",keterangan:""},
    {tanggal:"2026-04-26",waktu:"",kegiatan:"Aksi Kasih bersama PMK FK-FKG",tempat:"Malino",kategori:"Pelayanan",keterangan:"30 warga terlayani"},
    {tanggal:"2026-06-06",waktu:"",kegiatan:"Training skill klinis (sesi 2)",tempat:"",kategori:"Pelatihan",keterangan:""},
    {tanggal:"2026-06-26",waktu:"",kegiatan:"Bakti Sosial hari pertama",tempat:"Kel. Pasang, Toraja Utara",kategori:"Pelayanan",keterangan:"300 warga terlayani"},
    {tanggal:"2026-06-27",waktu:"",kegiatan:"Bakti Sosial hari kedua",tempat:"Kel. Nanggala, Toraja Utara",kategori:"Pelayanan",keterangan:"200 warga terlayani"},
    {tanggal:"2026-10-24",waktu:"",kegiatan:"Bina Kasih 2026",tempat:"",kategori:"Kebersamaan",keterangan:"24–25 Oktober 2026"},
  ],
  Pengurus: [
    {urutan:"1",nama:"Nama Ketua",jabatan:"Ketua",bidang:"",angkatan:"",foto:""},
    {urutan:"2",nama:"Gideon Benhinn Somba Kombongan",jabatan:"Sekretaris",bidang:"",angkatan:"2024",foto:""},
    {urutan:"3",nama:"Nama Bendahara",jabatan:"Bendahara",bidang:"",angkatan:"",foto:""},
    {urutan:"4",nama:"Nama Pengurus",jabatan:"Ketua Bidang",bidang:B1,angkatan:"",foto:""},
    {urutan:"5",nama:"Nama Pengurus",jabatan:"Ketua Bidang",bidang:B2,angkatan:"",foto:""},
    {urutan:"6",nama:"Nama Pengurus",jabatan:"Ketua Bidang",bidang:B3,angkatan:"",foto:""},
  ],
  Proker: [
    ["2025-2026",B1,"Masa Perkenalan GMKI (Maper 1)","Dept. Organisasi","2025-12-15","2025-12-16","Selesai","52 peserta hari pertama, 47 peserta hari kedua"],
    ["2025-2026",B1,"Masa Perkenalan Gabungan FK-FKG & Hukum (Maper 2)","Dept. Organisasi","2026-09-01","2026-09-30","Selesai","Dijadwalkan September 2026"],
    ["2025-2026",B1,"Bina Kasih","Dept. Organisasi","2026-10-24","2026-10-25","Selesai","Diundur dari rencana Maret 2026"],
    ["2025-2026",B1,"Pengumpulan database anggota","Dept. Organisasi","2025-09-26","2026-12-07","Selesai","Data terkumpul 65% dari anggota aktif"],
    ["2025-2026",B1,"Pengelolaan media sosial","Dept. Komunikasi","2025-09-26","2026-12-07","Selesai","Instagram, TikTok, dan Facebook"],
    ["2025-2026",B2,"Latihan Kepemimpinan Komisariat (LKK)","Dept. Pendidikan Kader","2026-10-01","2026-10-31","Batal","Tidak terealisasi karena keterbatasan waktu"],
    ["2025-2026",B2,"Training skill klinis","Dept. Pendidikan Kader","2026-04-20","2026-06-06","Selesai","Sesi 20 April dan 6 Juni 2026"],
    ["2025-2026",B2,"Kakak Pendamping (Marga Komisariat)","Dept. Kerohanian","2026-02-01","2026-02-28","Selesai","Kelompok PA dialihkan menjadi Marga Komisariat angkatan 2026"],
    ["2025-2026",B2,"Ibadah rutin","Dept. Kerohanian","","","Batal","Tidak berjalan terpisah; digabung dengan ibadah besar program lain"],
    ["2025-2026",B3,"GMKI Goes To School","Dept. Aksi","2026-02-04","2026-02-04","Selesai","SMA Kristen Barana'"],
    ["2025-2026",B3,"Aksi Kasih (kunjungan kasih)","Dept. Aksi","2026-04-26","2026-04-26","Selesai","Malino, bersama PMK FK-FKG; 30 warga terlayani"],
    ["2025-2026",B3,"Tentiran persiapan ujian CBT","Dept. Aksi","","","Selesai","2 kali, khusus prodi PDU"],
    ["2025-2026",B3,"Bakti Sosial","Dept. Pelayanan","2026-06-26","2026-06-27","Selesai","Toraja Utara: 300 warga Kel. Pasang, 200 warga Kel. Nanggala"],
    ["2025-2026",B3,"Ibadah gabungan antarkomisariat","Dept. Pelayanan","","","Batal","Belum menemukan jadwal yang cocok dengan komisariat lain"],
  ].map(([periode,bidang,program,penanggung_jawab,mulai,selesai,status,keterangan]) => ({periode,bidang,program,penanggung_jawab,mulai,selesai,status,keterangan})),
  Dokumen: [
    {kategori:"AD/ART",judul:"Anggaran Dasar dan Anggaran Rumah Tangga GMKI",nomor:"",tanggal:"",tautan:""},
    {kategori:"SK",judul:"SK Susunan Pengurus Komisariat Masa Bakti 2025-2026",nomor:"320005/SC/INT/K/MKS/XI/2025",tanggal:"",tautan:""},
  ],
  Galeri: [
    {tanggal:"2026-06-26",kegiatan:"Bakti Sosial Toraja Utara 2026",keterangan:"Kel. Pasang",foto:""},
    {tanggal:"2026-06-26",kegiatan:"Bakti Sosial Toraja Utara 2026",keterangan:"Kel. Nanggala",foto:""},
    {tanggal:"2026-04-26",kegiatan:"Aksi Kasih Malino 2026",keterangan:"Bersama PMK FK-FKG",foto:""},
    {tanggal:"2026-02-04",kegiatan:"GMKI Goes To School",keterangan:"SMA Kristen Barana'",foto:""},
    {tanggal:"2026-10-24",kegiatan:"Bina Kasih 2026",keterangan:"",foto:""},
  ],
  Kas: [
    {bulan:"2026-12",pemasukan:"850000",pengeluaran:"450000"},
  ],
  StatusSurat: [
    {kode:"PS-0001",masuk:"2026-12-12",atas_nama:"Pengurus Komisariat",status:"Sedang ditinjau",keterangan:"Permohonan diterima dan sedang ditinjau Sekretaris.",nomor_surat:"",diperbarui:"2026-12-12 23:50"},
    {kode:"PS-0002",masuk:"2026-12-10",atas_nama:"Panitia Bakti Sosial 2027",status:"Selesai",keterangan:"Surat sudah dikirim ke email pemohon.",nomor_surat:"0001/SP-BAKSOS/EKS/B/KKG-UNHAS/XII/2026",diperbarui:"2026-12-11 09:12"},
  ],
};

/* ---------- alat bantu ---------- */
const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const key = s => String(s || "").trim().toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
const url = u => /^https:\/\//i.test(String(u || "").trim()) ? String(u).trim() : "";
const num = v => { const s = String(v ?? "").replace(/[.,]00$/, "").replace(/[^\d-]/g, ""); return parseInt(s, 10) || 0; };
const rp = n => (n < 0 ? "-Rp" : "Rp") + Math.abs(n).toLocaleString("id-ID");
const today = () => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); };
function pd(v) {
  const s = String(v || "").trim(); let m;
  if ((m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/))) return new Date(+m[1], m[2] - 1, +m[3]);
  if ((m = s.match(/^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{4})/))) return new Date(+m[3], m[2] - 1, +m[1]);
  if ((m = s.match(/^(\d{4})-(\d{1,2})$/))) return new Date(+m[1], m[2] - 1, 1);
  if ((m = s.match(/^(\d{1,2})[\/.-](\d{4})$/))) return new Date(+m[2], m[1] - 1, 1);
  return null;
}
const fd = d => d ? `${d.getDate()} ${BLN[d.getMonth()]} ${d.getFullYear()}` : "";
const fdh = d => d ? `${HARI[d.getDay()]}, ${fd(d)}` : "";
const img = u => { const s = url(u); if (!s) return ""; const m = s.match(/\/d\/([\w-]{20,})/) || s.match(/[?&]id=([\w-]{20,})/); return m ? `https://drive.google.com/thumbnail?id=${m[1]}&sz=w1200` : s; };
const nb = s => String(s || "").replace(/-/g, "\u2011");
const ini = n => String(n || "?").split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0].toUpperCase()).join("");
const daysTo = d => Math.round((d - today()) / 864e5);

function parseCSV(t) {
  const rows = []; let row = [], f = "", q = false;
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (q) { if (c === '"') { if (t[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; }
    else if (c === '"') q = true;
    else if (c === ",") { row.push(f); f = ""; }
    else if (c === "\n") { row.push(f); rows.push(row); row = []; f = ""; }
    else if (c !== "\r") f += c;
  }
  if (f !== "" || row.length) { row.push(f); rows.push(row); }
  return rows;
}
function toObjs(rows) {
  if (!rows.length) return [];
  const h = rows[0].map(key);
  return rows.slice(1).filter(r => r.some(v => String(v).trim() !== ""))
    .map(r => Object.fromEntries(h.map((k, i) => [k, String(r[i] ?? "").trim()])));
}

/* ---------- data ---------- */
let D, S, demo = true;
function build(src) {
  const set = {};
  for (const r of src.Pengaturan) { const k = key(Array.isArray(r) ? r[0] : r.kunci); if (k) set[k] = Array.isArray(r) ? r[1] : r.nilai; }
  const sortDate = (a, b, f) => (pd(b[f]) || 0) - (pd(a[f]) || 0);
  D = {
    berita: src.Pengumuman.filter(x => x.judul && key(x.tampil) !== "tidak").sort((a, b) => sortDate(a, b, "tanggal")),
    agenda: src.Agenda.filter(x => x.kegiatan && pd(x.tanggal)).sort((a, b) => pd(a.tanggal) - pd(b.tanggal)),
    pengurus: src.Pengurus.filter(x => x.nama).sort((a, b) => (num(a.urutan) || 999) - (num(b.urutan) || 999)),
    proker: src.Proker.filter(x => x.program).map(x => ({...x, status: STATUS.find(s => key(s) === key(x.status)) || "Rencana"})),
    dokumen: src.Dokumen.filter(x => x.judul),
    galeri: src.Galeri.filter(x => x.kegiatan || x.foto),
    kas: (src.Kas || []).filter(x => pd(x.bulan)).sort((a, b) => pd(a.bulan) - pd(b.bulan)),
    status: (src.StatusSurat || []).filter(x => x.kode),
  };
  S = set;
}
build(DEMO);

async function load() {
  const id = String(CFG.sheetId || "").trim();
  if (!id) return showNote(true);
  try {
    const res = await Promise.allSettled(TABS.map(t =>
      fetch(`https://docs.google.com/spreadsheets/d/${encodeURIComponent(id)}/gviz/tq?tqx=out:csv&headers=1&sheet=${encodeURIComponent(t)}`)
        .then(r => { if (!r.ok) throw new Error(t + " " + r.status); return r.text(); })));
    if (res.slice(0, 2).some(x => x.status === "rejected")) throw (res.find(x => x.status === "rejected") || {}).reason;
    const src = {};
    TABS.forEach((t, i) => { src[t] = res[i].status === "fulfilled" ? toObjs(parseCSV(res[i].value)) : []; });
    build(src); demo = false; showNote(false); render();
  } catch (e) {
    console.warn("Gagal memuat Google Sheets:", e);
    showNote(true, "Google Sheets belum bisa dibaca (cek ID di config.js dan izin berbagi). Sementara menampilkan data contoh.");
  }
}
function showNote(on, msg) {
  const n = $("#note"); n.hidden = !on;
  n.textContent = msg || "Menampilkan data contoh. Isi website akan berganti otomatis setelah Google Sheets komisariat disambungkan.";
}

/* ---------- potongan tampilan ---------- */
const calBox = (d, sm) => `<div class="cal${sm ? " sm" : ""}"><span>${BL3[d.getMonth()]}</span><b>${d.getDate()}</b><small>${HARI[d.getDay()].slice(0, 3)}</small></div>`;
const btn = (href, text, cls = "line", ext = true) => href
  ? `<a class="btn ${cls}" href="${esc(href)}"${ext ? ' target="_blank" rel="noopener"' : ""}>${esc(text)}</a>`
  : `<span class="btn ${cls}" aria-disabled="true">${esc(text)} · segera</span>`;
const empty = t => `<div class="empty">${esc(t)}</div>`;
const sec = (inner, cls = "") => `<section class="band ${cls}"><div class="wrap">${inner}</div></section>`;
const head = (h, extra = "") => `<div class="head"><h2>${esc(h)}</h2>${extra}</div>`;
const upcoming = () => D.agenda.filter(a => pd(a.tanggal) >= today());

function newsCard(n, full) {
  const d = pd(n.tanggal), g = img(n.gambar), t = url(n.tautan);
  const isi = String(n.isi || ""), short = isi.length > 220 && !full;
  return `<article class="card">${g ? `<img class="ncover" src="${esc(g)}" alt="" loading="lazy">` : ""}
    <div class="meta"><span class="pill">${esc(n.kategori || "Pengumuman")}</span> ${esc(fd(d))}</div>
    <h3>${esc(n.judul)}</h3>
    ${short ? `<p>${esc(isi.slice(0, 200))}…</p><details><summary>Baca selengkapnya</summary><p>${esc(isi)}</p></details>` : `<p>${esc(isi)}</p>`}
    ${t ? `<a class="btn blue" style="margin-top:8px" href="${esc(t)}" target="_blank" rel="noopener">${/forms\.gle|docs\.google\.com\/forms/.test(t) ? "Isi formulir" : "Buka tautan"}</a>` : ""}</article>`;
}
function evItem(a) {
  const d = pd(a.tanggal), n = daysTo(d);
  return `<div class="ev">${calBox(d)}<div><span class="tag">${esc(a.kategori || "Kegiatan")}</span>
    <h3>${esc(a.kegiatan)}</h3><div class="meta">${esc(fdh(d))}${a.waktu ? " · " + esc(a.waktu) : ""}${a.tempat ? " · " + esc(a.tempat) : ""}</div>
    ${a.keterangan ? `<p class="small">${esc(a.keterangan)}</p>` : ""}${n >= 0 && n <= 7 ? `<span class="cnt">${n === 0 ? "Hari ini" : n + " hari lagi"}</span>` : ""}</div></div>`;
}
function statusFigs(list) {
  const c = Object.fromEntries(STATUS.map(s => [s, list.filter(p => p.status === s).length]));
  const tot = list.length || 1;
  return `<div class="stackbar">${STATUS.map(s => c[s] ? `<i style="width:${c[s] / tot * 100}%;background:${STC[s]}" title="${s}"></i>` : "").join("")}</div>
    <div class="legend">${STATUS.map(s => `<span><i style="background:${STC[s]}"></i>${s} ${c[s]}</span>`).join("")}</div>`;
}

/* ---------- halaman ---------- */
const V = {};
const pk = s => String(s || "").replace(/\D/g, "");
function prokerSet() {
  const all = D.proker.map(p => ({...p, per: p.periode || S.periode || ""}));
  const periods = [...new Set(all.map(p => p.per))].sort((x, y) => pk(y).localeCompare(pk(x)));
  const curRows = all.some(p => pk(p.per) === pk(S.periode));
  const per = (state.per && periods.find(x => pk(x) === pk(state.per))) || (curRows ? periods.find(x => pk(x) === pk(S.periode)) : periods[0]) || "";
  return {list: all.filter(p => pk(p.per) === pk(per)), per, periods, fallback: !curRows && !!per && !state.per};
}
V.beranda = () => {
  const up = upcoming(), nx = up[0], last = D.agenda.filter(a => pd(a.tanggal) < today()).pop();
  const ev = nx || last;
  const ticket = ev ? (() => { const d = pd(ev.tanggal), n = daysTo(d); return `
      <div class="next">${calBox(d)}<div><h3>${esc(ev.kegiatan)}</h3>
      <div class="meta">${esc(ev.waktu || "")}${ev.waktu && ev.tempat ? " · " : ""}${esc(ev.tempat || "")}</div>
      ${nx ? `<span class="cnt">${n === 0 ? "Hari ini" : n + " hari lagi"}</span>` : `<span class="small mut">${esc(fd(d))}</span>`}</div></div>
      ${nx ? up.slice(1, 4).map(a => { const e = pd(a.tanggal); return `<div class="mini"><span class="d">${e.getDate()} ${BL3[e.getMonth()]}</span><span>${esc(a.kegiatan)}</span></div>`; }).join("") : `<p class="small mut">Belum ada kegiatan mendatang yang dijadwalkan.</p>`}`; })()
    : `<p class="mut">Belum ada kegiatan terjadwal.</p>`;
  const {list: pl, per} = prokerSet();
  const jalan = pl.filter(p => p.status === "Berjalan");
  return `<section class="hero"><div class="wrap">
      <div><span class="per">Periode ${esc(S.periode || "")}</span>
        <h1>${esc(nb(S.nama_singkat || "GMKI Komisariat"))}</h1>
        <p>${esc(S.deskripsi || "")}</p>
        <div class="row"><a class="btn pri" href="#agenda">Lihat agenda</a>${url(S.link_daftar_anggota) ? `<a class="btn ghost" href="${esc(url(S.link_daftar_anggota))}" target="_blank" rel="noopener">Daftar anggota GMKI</a>` : ""}</div>
      </div>
      <div class="ticket"><div class="lab">${nx ? "Kegiatan terdekat" : "Kegiatan terakhir"}</div>${ticket}<a href="#agenda" class="small">Semua agenda →</a></div>
    </div></section>`
  + sec(head("Kabar terbaru", `<a href="#berita">Semua berita →</a>`)
      + (D.berita.length ? `<div class="grid">${D.berita.slice(0, 3).map(n => newsCard(n)).join("")}</div>` : empty("Belum ada pengumuman.")))
  + sec(head(`Program kerja ${per}`, `<a href="#proker">Lihat timeline →</a>`)
      + `<div class="figs"><div class="fig"><b>${pl.length}</b><span>program kerja</span></div>
         <div class="fig"><b>${pl.filter(p => p.status === "Selesai").length}</b><span>terlaksana</span></div>
         <div class="fig"><b>${jalan.length}</b><span>sedang berjalan</span></div></div>`
      + statusFigs(pl)
      + (jalan.length ? `<p class="small mut" style="margin-top:14px">Sedang berjalan: ${jalan.map(p => esc(p.program)).join(" · ")}</p>` : ""), "alt")
  + sec(head("Layanan") + services());
};

V.profil = () => {
  const misi = String(S.misi || "").split(/\n|;/).map(s => s.trim()).filter(Boolean);
  const sej = String(S.sejarah || "").split(/\n+/).filter(Boolean);
  return sec(`<div class="two"><div><h1>Tentang kami</h1><p class="mut">${esc(S.nama_lengkap || "")}</p>
      ${sej.map(p => `<p>${esc(p)}</p>`).join("")}</div>
      <div class="visi"><h3>Visi</h3><p>${esc(S.visi || "")}</p>${misi.length ? `<h3>Misi</h3><ol>${misi.map(m => `<li>${esc(m)}</li>`).join("")}</ol>` : ""}</div></div>`)
  + sec(head(`Struktur pengurus ${S.periode || ""}`)
      + (D.pengurus.length ? `<div class="people">${D.pengurus.map((p, i) => { const f = img(p.foto); return `
        <div class="person${i < 3 ? " lead" : ""}"><div class="av">${f ? `<img src="${esc(f)}" alt="" loading="lazy">` : esc(ini(p.nama))}</div>
        <div><b>${esc(p.nama)}</b><span>${esc([p.jabatan, p.bidang].filter(Boolean).join(" "))}${p.angkatan ? " · Angkatan " + esc(p.angkatan) : ""}</span></div></div>`; }).join("")}</div>`
        : empty("Struktur pengurus belum diisi.")), "alt");
};

V.berita = () => {
  const cats = [...new Set(D.berita.map(n => n.kategori || "Pengumuman"))];
  const f = state.kat;
  const list = D.berita.filter(n => !f || (n.kategori || "Pengumuman") === f);
  return sec(`<h1>Berita & pengumuman</h1>
    ${cats.length > 1 ? `<div class="chips">${["", ...cats].map(c => `<button class="chip${c === (f || "") ? " on" : ""}" data-kat="${esc(c)}">${esc(c || "Semua")}</button>`).join("")}</div>` : ""}
    ${list.length ? `<div class="list">${list.map(n => newsCard(n, false)).join("")}</div>` : empty("Belum ada berita.")}`);
};

V.agenda = () => {
  const up = upcoming(), past = D.agenda.filter(a => pd(a.tanggal) < today()).reverse();
  let last = "", html = "";
  for (const a of up) { const d = pd(a.tanggal), m = `${BLN[d.getMonth()]} ${d.getFullYear()}`; if (m !== last) { html += `<div class="month">${m}</div>`; last = m; } html += evItem(a); }
  const kal = url(S.link_kalender);
  return sec(head("Agenda kegiatan", kal ? `<a class="btn line" href="${esc(kal)}" target="_blank" rel="noopener">Buka Google Calendar</a>` : "")
    + (html || empty("Belum ada kegiatan mendatang."))
    + (past.length ? `<details style="margin-top:20px"><summary>Kegiatan yang sudah lewat (${past.length})</summary>${past.map(evItem).join("")}</details>` : ""));
};

const short = (s, e) => {
  const d1 = s.getDate(), m1 = BL3[s.getMonth()], yy = d => String(d.getFullYear()).slice(2);
  if (+s === +e) return `${d1} ${m1}`;
  if (s.getFullYear() === e.getFullYear() && s.getMonth() === e.getMonth()) return `${d1}–${e.getDate()} ${m1}`;
  if (s.getFullYear() === e.getFullYear()) return `${d1} ${m1} – ${e.getDate()} ${BL3[e.getMonth()]}`;
  return `${d1} ${m1} ${yy(s)} – ${e.getDate()} ${BL3[e.getMonth()]} ${yy(e)}`;
};
const mkey = m => m.getFullYear() * 12 + m.getMonth();
const trackW = () => { const w = window.innerWidth; return Math.min(w, 1240) - 2 * Math.max(16, w * 0.04) - (w > 700 ? 300 : 0) - 2; };
V.proker = () => {
  const {list: base, per, periods, fallback} = prokerSet();
  if (!base.length) return sec(`<h1>Program kerja</h1>` + empty("Belum ada program kerja."));
  const bids = [...new Set(base.map(p => p.bidang || "Lainnya"))];
  const fb = state.bid, fs = state.st;
  const list = base.filter(p => (!fb || (p.bidang || "Lainnya") === fb) && (!fs || p.status === fs));
  const ds = base.flatMap(p => [pd(p.mulai), pd(p.selesai)]).filter(Boolean);
  const view = state.view === "bulan" && ds.length ? "bulan" : "tahun";
  const t = today();
  let A = null, B = null, cols = [], nav = "", tp = null;
  if (ds.length) {
    const lo = new Date(Math.min(...ds)), hi = new Date(Math.max(...ds)), all = [];
    for (let d = new Date(lo.getFullYear(), lo.getMonth(), 1); d <= hi; d = new Date(d.getFullYear(), d.getMonth() + 1, 1)) all.push(d);
    if (view === "tahun") { A = all[0]; B = new Date(hi.getFullYear(), hi.getMonth() + 1, 1); cols = all; }
    else {
      const cur = all.find(m => mkey(m) === Number(state.mon)) || all.find(m => mkey(m) === mkey(t)) || all.filter(m => m <= t).pop() || all[0];
      state.mon = String(mkey(cur));
      A = cur; B = new Date(cur.getFullYear(), cur.getMonth() + 1, 1);
      const nd = new Date(cur.getFullYear(), cur.getMonth() + 1, 0).getDate();
      for (let d = 1; d <= nd; d++) cols.push(new Date(cur.getFullYear(), cur.getMonth(), d));
      const i = all.indexOf(cur), prev = all[i - 1], next = all[i + 1];
      nav = `<div class="mnav">
        <button class="chip" data-mon="${prev ? mkey(prev) : ""}" ${prev ? "" : "disabled"} aria-label="Bulan sebelumnya">‹</button>
        <select id="pmon" aria-label="Pilih bulan">${all.map(m => `<option value="${mkey(m)}"${m === cur ? " selected" : ""}>${BLN[m.getMonth()]} ${m.getFullYear()}</option>`).join("")}</select>
        <button class="chip" data-mon="${next ? mkey(next) : ""}" ${next ? "" : "disabled"} aria-label="Bulan berikutnya">›</button></div>`;
    }
    if (t >= A && t < B) tp = (t - A + (view === "bulan" ? 432e5 : 0)) / (B - A) * 100;
  }
  const pos = d => Math.max(0, Math.min(100, (d - A) / (B - A) * 100));
  const mw = cols.length ? 100 / cols.length : 100;
  const step = Math.max(1, Math.ceil(cols.length * (view === "bulan" ? 22 : 46) / Math.max(200, trackW())));
  const head = cols.map((c, i) => {
    if (view === "bulan") {
      const sun = c.getDay() === 0, show = i === 0 || (c.getDate() % step === 0 && cols.length - c.getDate() >= step / 2) || step === 1;
      return show ? `<span class="day${sun ? " sun-t" : ""}" style="left:${i * mw}%;width:${mw}%">${c.getDate()}</span>` : "";
    }
    return i % step || (i > 0 && i * mw > 100 - 46 / Math.max(200, trackW()) * 100) ? "" : `<span style="left:${i * mw}%">${BL3[c.getMonth()]}${c.getMonth() === 0 || i === 0 ? " " + String(c.getFullYear()).slice(2) : ""}</span>`;
  }).join("");
  const suns = view === "bulan" ? cols.map((c, i) => c.getDay() === 0 ? `<i class="sun" style="left:${i * mw}%;width:${mw}%"></i>` : "").join("") : "";
  let hidden = 0;
  const rows = bids.filter(bd => !fb || bd === fb).map(bd => {
    const items = list.filter(p => {
      if ((p.bidang || "Lainnya") !== bd) return false;
      if (view !== "bulan") return true;
      const s = pd(p.mulai) || pd(p.selesai), e = pd(p.selesai) || s;
      if (!s) { hidden++; return false; }
      return s < B && new Date(e.getFullYear(), e.getMonth(), e.getDate() + 1) > A;
    });
    if (!items.length) return "";
    return `<div class="grp">${esc(bd)}</div>` + items.map(p => {
      const s = pd(p.mulai) || pd(p.selesai), e = pd(p.selesai) || s;
      const when = s ? esc(fd(s)) + (+e !== +s ? " – " + esc(fd(e)) : "") : "Tanggal belum ditentukan";
      let bar = `<span class="nodate">Tanpa tanggal</span>`;
      if (s && A) {
        const e1 = new Date(e.getFullYear(), e.getMonth(), e.getDate() + 1);
        const l = pos(s), w = Math.max(pos(e1) - l, view === "bulan" ? mw * 0.9 : 1.2);
        const lab = esc(short(s, e)), cl = s < A ? " cl" : "", cr = e1 > B ? " cr" : "";
        const inside = w > 30 && p.status !== "Batal";
        const lb = inside ? `<span class="blab in" style="left:calc(${l}% + 8px)">${lab}</span>`
          : l + w < 60 ? `<span class="blab" style="left:calc(${l + w}% + 6px)">${lab}</span>`
          : `<span class="blab" style="right:calc(${100 - l}% + 6px)">${lab}</span>`;
        bar = `<i class="barx ${p.status}${cl}${cr}" style="left:${l}%;width:${w}%" title="${esc(p.program)}: ${lab}"></i>${lb}`;
      }
      return `<div class="tlrow"><div class="lab"><b>${esc(p.program)}</b><small>${esc(p.penanggung_jawab || "")}${p.penanggung_jawab ? " · " : ""}${when}</small> <span class="pill ${p.status}">${p.status}</span>${p.keterangan ? `<span class="ket">${esc(p.keterangan)}</span>` : ""}</div>
        <div class="track" style="--mw:${mw}%">${suns}${tp !== null ? `<i class="today" style="left:${tp}%"></i>` : ""}${bar}</div></div>`;
    }).join("");
  }).join("");
  return sec(`<h1>Program kerja & timeline</h1><p class="mut">Periode ${esc(per)}.</p>
    ${fallback ? `<p class="small" style="background:var(--sky);padding:10px 14px;border-radius:10px">Program kerja periode ${esc(S.periode || "")} belum diisi, jadi yang ditampilkan adalah periode ${esc(per)}.</p>` : ""}
    ${statusFigs(base)}
    ${periods.length > 1 ? `<div class="chips" style="margin-top:20px">${periods.map(c => `<button class="chip${pk(c) === pk(per) ? " on" : ""}" data-per="${esc(c)}">Periode ${esc(c)}</button>`).join("")}</div>` : ""}
    <div class="chips"${periods.length > 1 ? "" : ' style="margin-top:20px"'}>${["", ...bids].map(c => `<button class="chip${c === (fb || "") ? " on" : ""}" data-bid="${esc(c)}">${esc(c || "Semua bidang")}</button>`).join("")}</div>
    <div class="chips">${["", ...STATUS].map(c => `<button class="chip${c === (fs || "") ? " on" : ""}" data-st="${esc(c)}">${esc(c || "Semua status")}</button>`).join("")}</div>
    <div class="viewbar"><div class="chips seg"><button class="chip${view === "tahun" ? " on" : ""}" data-view="tahun">Seluruh periode</button><button class="chip${view === "bulan" ? " on" : ""}" data-view="bulan">Per bulan (tanggal)</button></div>${nav}</div>
    <div class="tlleg"><span><i class="sw Selesai"></i>Selesai: sudah terlaksana</span><span><i class="sw Berjalan"></i>Berjalan: sedang dikerjakan</span><span><i class="sw Rencana"></i>Rencana: belum mulai</span><span><i class="sw Batal"></i>Batal: tidak dilaksanakan</span>${tp !== null ? `<span><i class="sw now"></i>Hari ini (${today().getDate()} ${BL3[today().getMonth()]})</span>` : ""}</div>
    <div class="tl"><div class="tlhead"><div>Program</div><div class="months${view === "bulan" ? " days" : ""}">${head}</div></div>
    ${rows || `<div style="padding:20px">${empty(view === "bulan" ? "Tidak ada program kerja di bulan ini." : "Tidak ada program dengan filter ini.")}</div>`}</div>
    ${view === "bulan" && hidden ? `<p class="small mut" style="margin-top:10px">${hidden} program tanpa tanggal tidak ditampilkan pada tampilan per bulan.</p>` : ""}`);
};

V.dokumen = () => {
  const order = ["AD/ART", "PO", "SK"];
  const cats = [...new Set([...order.filter(o => D.dokumen.some(d => d.kategori === o)), ...D.dokumen.map(d => d.kategori || "Lainnya")])];
  return sec(`<h1>Dokumen organisasi</h1><p class="mut">Dokumen dibuka di Google Drive.</p>`
    + (D.dokumen.length ? cats.map(c => `<div class="docs"><h3>${esc(c)}</h3><div class="card" style="padding:4px 20px">${D.dokumen.filter(d => (d.kategori || "Lainnya") === c).map(d => `
      <div class="doc"><div><b>${esc(d.judul)}</b><span class="small mut">${esc([d.nomor, fd(pd(d.tanggal))].filter(Boolean).join(" · "))}</span></div>
      ${url(d.tautan) ? `<a class="btn line" href="${esc(url(d.tautan))}" target="_blank" rel="noopener">Buka</a>` : `<span class="small mut">Tautan belum diisi</span>`}</div>`).join("")}</div></div>`).join("")
      : empty("Belum ada dokumen.")));
};

V.galeri = () => {
  const keg = [...new Set(D.galeri.map(g => g.kegiatan || "Dokumentasi"))];
  return sec(`<h1>Galeri kegiatan</h1>` + (D.galeri.length ? keg.map(k => {
    const items = D.galeri.filter(g => (g.kegiatan || "Dokumentasi") === k), d = pd(items[0].tanggal);
    return `<h3 style="margin-top:24px">${esc(k)} <span class="small mut">${esc(fd(d))}</span></h3><div class="gal">${items.map((g, i) => {
      const f = img(g.foto), full = url(g.foto);
      return `<a class="ph ph${i % 4}" ${full ? `href="${esc(full)}" target="_blank" rel="noopener"` : ""}>${f ? `<img src="${esc(f)}" alt="${esc(g.keterangan || k)}" loading="lazy">` : ""}<span>${esc(g.keterangan || "")}</span></a>`;
    }).join("")}</div>`;
  }).join("") : empty("Belum ada foto.")));
};

V.kas = () => {
  const s0 = num(S.saldo_awal_kas);
  let run = s0;
  const rows = D.kas.map(x => { const i = num(x.pemasukan), o = num(x.pengeluaran); run += i - o; return { d: pd(x.bulan), i, o, akhir: run }; });
  const tin = rows.reduce((a, r) => a + r.i, 0), tout = rows.reduce((a, r) => a + r.o, 0);
  const nomor = String(S.rekening_nomor || "").trim();
  const waNo = String(S.wa_bendahara || "").replace(/\D/g, "").replace(/^0/, "62");
  const waTxt = encodeURIComponent("Shalom Bendahara, saya sudah transfer ke rekening kas " + (S.nama_singkat || "komisariat") + " sebesar Rp... atas nama ... untuk ... . Berikut bukti transfernya.");
  const rek = nomor ? `<div class="card rek"><h3>Rekening Bendahara</h3>
      <p class="mut small">Untuk iuran, persembahan, atau sumbangan kegiatan.</p>
      <div class="bank">${esc(S.rekening_bank || "")}</div>
      <div class="norek" id="norek">${esc(nomor)}</div>
      <div class="small">a.n. <b>${esc(S.rekening_atas_nama || "")}</b></div>
      <div class="row" style="margin-top:14px"><button class="btn blue" type="button" id="salin">Salin nomor rekening</button>${waNo ? `<a class="btn line" href="https://wa.me/${esc(waNo)}?text=${waTxt}" target="_blank" rel="noopener">Konfirmasi transfer via WhatsApp</a>` : ""}</div>
      <p class="small mut" id="salin-msg" style="margin-top:8px">Setelah transfer, kirim bukti ke Bendahara agar tercatat.</p></div>`
    : `<div class="card rek"><h3>Rekening Bendahara</h3><p class="mut">Nomor rekening belum diisi.</p></div>`;
  return sec(`<h1>Kas komisariat</h1><p class="mut">Ringkasan keuangan komisariat untuk transparansi kepada anggota.</p>
    <div class="kasgrid"><div class="card saldo"><span class="small mut">Saldo saat ini</span><b class="big">${rp(s0 + tin - tout)}</b>
      <div class="kasmini"><div><span class="small mut">Total pemasukan</span><b class="in-t">${rp(tin)}</b></div><div><span class="small mut">Total pengeluaran</span><b class="out-t">${rp(tout)}</b></div></div>
      <p class="small mut" style="margin:10px 0 0">Saldo awal periode ${esc(S.periode || "")}: ${rp(s0)}</p></div>${rek}</div>
    <p class="small mut" style="margin-top:14px">Rincian pemasukan dan pengeluaran dicatat oleh Bendahara dan dilaporkan dalam LPJ.</p>`);
};


const STP = {"Sedang ditinjau": "amber", "Disetujui": "Berjalan", "Selesai": "Selesai", "Ditolak": "Batal"};
function services(full = true) {
  const wa = String(S.whatsapp || "").replace(/\D/g, "").replace(/^0/, "62");
  return `<div class="grid svc">
    ${full ? `<div class="card"><h3>Permohonan surat</h3><p class="small mut">Ajukan surat atas nama pengurus atau kepanitiaan. Setiap permohonan ditinjau Sekretaris, dan statusnya bisa dicek dengan kode permohonan.</p><div class="row">${btn(url(S.link_form_surat), "Ajukan permohonan", "blue")}<a href="#layanan" class="small">Cek status →</a></div></div>` : ""}
    <div class="card"><h3>Pendaftaran anggota</h3><p class="small mut">Pendaftaran dan kartu anggota digital GMKI melalui platform resmi GMKI pusat.</p>${btn(url(S.link_daftar_anggota), "Daftar di gmki.or.id")}</div>
    <div class="card"><h3>Hubungi sekretariat</h3><p class="small">${esc(S.email || "")}${S.whatsapp ? "<br>WA " + esc(S.whatsapp) : ""}${S.instagram ? "<br>Instagram @" + esc(String(S.instagram).replace(/^@/, "")) : ""}</p>${wa ? btn("https://wa.me/" + wa, "Chat WhatsApp") : ""}</div>
    <div class="card"><h3>Area pengurus</h3><p class="small mut">Agenda surat, data anggota, dan kas. Hanya terbuka untuk akun pengurus.</p>${btn(url(S.link_area_pengurus), "Buka Google Drive")}</div>
  </div>`;
}
V.layanan = () => sec(`<h1>Layanan</h1>
  <section class="card surat">
    <h2>Permohonan surat</h2>
    <p class="mut">Untuk surat atas nama Pengurus Komisariat atau kepanitiaan. Setiap permohonan ditinjau Sekretaris lebih dulu agar surat tidak disalahgunakan. Nomor surat dibuat otomatis oleh sistem setelah disetujui, dan surat kepanitiaan memakai urutan nomor milik kepanitiaan itu sendiri.</p>
    <ol class="steps">
      <li><b>Isi formulir & verifikasi email</b><span>Lengkapi data surat, lalu masukkan kode 6 angka yang dikirim ke email Anda.</span></li>
      <li><b>Sedang ditinjau</b><span>Kode permohonan (PS-xxxx) langsung muncul dan dikirim ke email. Sekretaris memeriksa permohonan.</span></li>
      <li><b>Surat dibuat</b><span>Nomor resmi diberikan, lalu surat diperiksa dan ditandatangani.</span></li>
      <li><b>Dikirim</b><span>PDF surat dikirim ke email atau WhatsApp Anda.</span></li>
    </ol>
    <div class="row">${btn(url(S.link_form_surat), "Ajukan permohonan", "blue")}</div>
    <form id="cek" class="cek" novalidate>
      <label for="kode">Cek status permohonan</label>
      <div class="row"><input id="kode" name="kode" placeholder="Contoh: PS-0001" autocomplete="off" inputmode="text"><button class="btn blue" type="submit">Cek</button></div>
      <p class="small mut">Kode yang sama juga bisa dipakai pihak penerima untuk memastikan keaslian nomor surat. Kirim ulang PDF dan riwayat permohonan tersedia di halaman Layanan Surat, menu "Status & riwayat"${url(S.link_form_surat) ? ` (<a href="${esc(url(S.link_form_surat))}" target="_blank" rel="noopener">buka</a>)` : ""}.</p>
      <div id="hasil" aria-live="polite"></div>
    </form>
  </section>`)
  + sec(`<h2 style="margin-bottom:20px">Layanan lain</h2>` + services(false), "alt");
function cekStatus(raw) {
  const out = $("#hasil"); if (!out) return;
  const v = String(raw || "").trim().toUpperCase();
  if (!v) { out.innerHTML = `<p class="err">Masukkan kode permohonan terlebih dahulu.</p>`; return; }
  const m = v.match(/(\d+)\s*$/), k = m ? "PS-" + m[1].padStart(4, "0") : v;
  const r = D.status.find(x => String(x.kode).trim().toUpperCase() === k);
  if (!r) { out.innerHTML = `<p class="err">Kode ${esc(k)} belum ditemukan. Status baru muncul beberapa menit setelah formulir dikirim. Pastikan kode sesuai email yang Anda terima.</p>`; return; }
  out.innerHTML = `<div class="hasil"><div class="meta"><span class="pill ${STP[r.status] || ""}">${esc(r.status || "-")}</span> ${esc(r.kode)}</div>
    <p>${esc(r.keterangan || "")}</p>
    <div class="small mut">${r.atas_nama ? "Atas nama: " + esc(r.atas_nama) + "<br>" : ""}${r.nomor_surat ? "Nomor surat: <b>" + esc(r.nomor_surat) + "</b><br>" : ""}${r.masuk ? "Masuk: " + esc(fd(pd(r.masuk)) || r.masuk) + "<br>" : ""}${r.diperbarui ? "Diperbarui: " + esc(r.diperbarui) : ""}</div></div>`;
}

/* ---------- kerangka ---------- */
const state = {kat: "", bid: "", st: "", per: "", view: "tahun", mon: ""};
function frame() {
  $("#bnama").textContent = nb(S.nama_singkat || "GMKI Komisariat");
  $("#bsub").textContent = S.cabang || "";
  const lg = img(S.logo);
  $("#mark").innerHTML = lg ? `<img src="${esc(lg)}" alt="Logo">` : "GMKI";
  const ig = String(S.instagram || "").replace(/^@/, "");
  $("#foot").innerHTML = `<div><b>${esc(S.nama_singkat || "")}</b><p>${esc(S.nama_lengkap || "")}</p><p class="motto">Ut Omnes Unum Sint</p></div>
    <div><b>Sekretariat</b><p>${esc(S.alamat || "")}</p><p>${esc(S.email || "")}${S.whatsapp ? "<br>WA " + esc(S.whatsapp) : ""}${ig ? `<br><a href="https://instagram.com/${esc(ig)}" target="_blank" rel="noopener">@${esc(ig)}</a>` : ""}</p></div>
    <div><b>Tautan</b><p><a href="https://gmki.or.id" target="_blank" rel="noopener">GMKI Pusat (gmki.or.id)</a><br><a href="#layanan">Layanan komisariat</a><br><a href="#dokumen">Dokumen organisasi</a></p>
    <p class="small">${demo ? "Data contoh" : "Isi diperbarui dari Google Sheets"}</p></div>`;
}
function render() {
  const r = (location.hash || "#beranda").slice(1);
  const page = V[r] ? r : "beranda";
  document.querySelectorAll("#nav a").forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + page));
  $("#main").innerHTML = V[page]();
  frame();
  document.title = (page === "beranda" ? "" : $(`#nav a[href="#${page}"]`).textContent + " · ") + (S.nama_singkat || "GMKI Komisariat");
}
$("#main").addEventListener("click", e => {
  const c = e.target.closest(".chip"); if (!c) return;
  if (c.dataset.kat !== undefined) state.kat = c.dataset.kat;
  if (c.dataset.bid !== undefined) state.bid = c.dataset.bid;
  if (c.dataset.st !== undefined) state.st = c.dataset.st;
  if (c.dataset.per !== undefined) { state.per = c.dataset.per; state.bid = ""; state.mon = ""; }
  if (c.dataset.view !== undefined) state.view = c.dataset.view;
  if (c.dataset.mon) state.mon = c.dataset.mon;
  render();
});
$("#main").addEventListener("click", e => {
  if (e.target.id !== "salin") return;
  const t = ($("#norek") || {}).textContent || "", m = $("#salin-msg");
  const ok = () => { if (m) m.textContent = "Nomor rekening tersalin."; };
  try { navigator.clipboard.writeText(t.replace(/\s/g, "")).then(ok, () => { if (m) m.textContent = "Tidak bisa menyalin otomatis. Tekan lama nomor rekening untuk menyalin."; }); }
  catch (err) { if (m) m.textContent = "Tidak bisa menyalin otomatis. Tekan lama nomor rekening untuk menyalin."; }
});
$("#main").addEventListener("change", e => { if (e.target.id === "pmon") { state.mon = e.target.value; render(); } });
$("#main").addEventListener("submit", e => { if (e.target.id !== "cek") return; e.preventDefault(); cekStatus($("#kode").value); });
$("#main").addEventListener("input", e => { if (e.target.id === "kode") { const h = $("#hasil"); if (h && h.querySelector(".err")) h.innerHTML = ""; } });
let rz;
window.addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(() => { if ((location.hash || "").slice(1) === "proker") render(); }, 250); });
window.addEventListener("hashchange", () => { render(); window.scrollTo(0, 0); });
render();
load();
}
