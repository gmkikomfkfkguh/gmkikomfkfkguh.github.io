/* Portal GMKI Komisariat FK-FKG Unhas
   Isi website diambil dari Google Sheets (lihat config.js).
   Jika belum disambungkan, website menampilkan DATA CONTOH di bawah. */
{
const CFG = window.PORTAL_CONFIG || {};
const TABS = ["Pengaturan", "Pengumuman", "Agenda", "Pengurus", "Proker", "Dokumen", "Galeri", "Kas", "StatusSurat", "Katalog", "StatusPinjam", "MasaBakti", "Anggota", "FotoBeranda"];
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
  MasaBakti: [
    {periode:"2025-2026",mulai:"2025-11-01",selesai:"2026-12-20",catatan:""},
    {periode:"2026-2027",mulai:"2026-12-21",selesai:"2027-12-20",catatan:""},
  ],
  StatusSurat: [
    {kode:"PS-0001",masuk:"2026-12-12",atas_nama:"Pengurus Komisariat",status:"Sedang ditinjau",keterangan:"Permohonan diterima dan sedang ditinjau Sekretaris.",nomor_surat:"",diperbarui:"2026-12-12 23:50"},
    {kode:"PS-0002",masuk:"2026-12-10",atas_nama:"Panitia Bakti Sosial 2027",status:"Selesai",keterangan:"Surat sudah dikirim ke email pemohon.",nomor_surat:"0001/SP-BAKSOS/EKS/B/KKG-UNHAS/XII/2026",diperbarui:"2026-12-11 09:12"},
  ],
  Katalog: [
    {kode_barang:"TND-01",nama_barang:"Tensimeter digital",kategori:"Alat kesehatan",foto:"",jumlah:"3",tersedia_hari_ini:"3",dipinjam_sampai:"",kondisi:"Baik"},
    {kode_barang:"STE-01",nama_barang:"Stetoskop",kategori:"Alat kesehatan",foto:"",jumlah:"4",tersedia_hari_ini:"0",dipinjam_sampai:"2026-12-20",kondisi:"Baik"},
    {kode_barang:"TND-02",nama_barang:"Tenda lipat 3 × 3 m",kategori:"Perlengkapan lapangan",foto:"",jumlah:"2",tersedia_hari_ini:"2",dipinjam_sampai:"",kondisi:"Baik"},
  ],
  StatusPinjam: [
    {kode:"PJM-2612-001",masuk:"2026-12-14",status:"Dipinjam",tanggal_pakai:"2026-12-17",tanggal_kembali:"2026-12-20",keterangan:"Barang sedang dipinjam. Kembalikan paling lambat pada tanggal kembali.",diperbarui:"2026-12-17 09:30"},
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
const thumb = (id, w) => `https://drive.google.com/thumbnail?id=${encodeURIComponent(id)}&sz=w${w}`;
const img = u => { const s = url(u); if (!s) return ""; const m = s.match(/\/d\/([\w-]{20,})/) || s.match(/[?&]id=([\w-]{20,})/); return m ? `https://drive.google.com/thumbnail?id=${m[1]}&sz=w1200` : s; };
// Logo: dari sheet bila alamatnya valid; kalau kosong atau gagal dimuat, pakai logo milik website sendiri.
const LOGO_SENDIRI = "apple-touch-icon.png";
const logoSrc = () => img(S.logo) || LOGO_SENDIRI;
document.addEventListener("error", e => { const t = e.target; if (t && t.tagName === "IMG" && t.hasAttribute("data-logo") && !t.src.endsWith(LOGO_SENDIRI)) t.src = LOGO_SENDIRI; }, true);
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
function rekapAnggota(rows) {
  const sel = new Map();
  for (const x of rows) {
    const pr = String(x.program_studi || x.prodi || "").trim(), ak = String(x.angkatan || "").trim(), j = String(x.jumlah || "").trim();
    if (!pr || !/^(19|20)\d{2}$/.test(ak) || !/^\d{1,4}$/.test(j)) continue;
    const k = pr + "\u0000" + ak;
    sel.set(k, (sel.get(k) || 0) + Number(j));
  }
  return [...sel].map(([k, jumlah]) => { const [prodi, angkatan] = k.split("\u0000"); return {prodi, angkatan, jumlah}; });
}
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
    // Filter ketat: bila tab belum ada, gviz bisa mengembalikan isi tab pertama.
    katalog: (src.Katalog || []).filter(x => x.kode_barang && x.nama_barang && x.jumlah !== undefined),
    pinjam: (src.StatusPinjam || []).filter(x => /^PJM-\d{4}-\d{3}$/i.test(String(x.kode || "").trim())),
    // Filter ketat: hanya baris berperiode "2025-2026" (bila tab belum ada, gviz bisa mengembalikan tab pertama).
    // Hanya jumlah per prodi & angkatan (tanpa nama). Filter ketat: angkatan 4 digit, jumlah bilangan bulat.
    anggota: rekapAnggota(src.Anggota || []),
    // Foto pembuka dari folder Drive (diisi Sistem Proker). Filter ketat: hanya ID file Drive yang sah.
    fotoBeranda: (src.FotoBeranda || []).map(x => ({id: String(x.id || "").trim(), kegiatan: String(x.kegiatan || "").trim()}))
      .filter(x => /^[\w-]{20,}$/.test(x.id)),
    masaBakti: (src.MasaBakti || []).filter(x => /^\d{4}-\d{4}$/.test(String(x.periode || "").trim()))
      .map(x => ({...x, periode: String(x.periode).trim()})).sort((a, b) => b.periode.localeCompare(a.periode)),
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
// Ikon garis 24x24 (tanpa pustaka luar).
const ICON = {
  beranda: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  profil: '<path d="M3 21h18M5 21V10M19 21V10M9.5 21v-6h5v6M2.5 10 12 3.5 21.5 10"/>',
  anggota: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.5"/><path d="M16.2 14.2c2.7.4 4.8 2.7 4.8 5.8"/>',
  berita: '<path d="M4 5h13v14H6a2 2 0 0 1-2-2z"/><path d="M17 8h3v9a2 2 0 0 1-2 2"/><path d="M7.5 9h6M7.5 12.5h6M7.5 16h4"/>',
  agenda: '<rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  proker: '<rect x="5" y="4.5" width="14" height="16.5" rx="2.5"/><path d="M9 3h6v3H9zM9 13l2 2 4-4"/>',
  jejak: '<path d="M5 21V4M5 4h11l-2.2 4L16 12H5"/>',
  dokumen: '<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/>',
  galeri: '<rect x="3" y="4" width="18" height="16" rx="2.5"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/>',
  kas: '<rect x="3" y="6" width="18" height="14" rx="2.5"/><path d="M3 10h18M16 15h2M6 6V4.5h11V6"/>',
  layanan: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  tutup: '<path d="M6 6l12 12M18 6 6 18"/>',
  panah: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  jam: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  lokasi: '<path d="M12 21s-6-5.4-6-10a6 6 0 0 1 12 0c0 4.6-6 10-6 10z"/><circle cx="12" cy="11" r="2"/>',
};
const ic = (n, c = "") => `<svg class="ic ${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[n] || ""}</svg>`;
// Formulir dibuka di halaman website sendiri (tanpa login Google); aktif bila link Apps Script-nya sudah diisi.
const formulir = (kunci, halaman) => url(S[kunci]) ? halaman : "";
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
const QUICK = [["profil", "Profil", "Siapa kami"], ["anggota", "Keanggotaan", "Satu keluarga"], ["agenda", "Kalender", "Bersama melayani"], ["berita", "Berita", "Kabar terbaru"], ["proker", "Program kerja", "Rencana & capaian"], ["layanan", "Layanan", "Surat & pinjam barang"]];
function slogan() {
  const t = String(S.slogan || "Tinggi Iman, Tinggi Ilmu, Tinggi Pengabdian").split(/[,.;]\s*/).map(x => x.trim()).filter(Boolean);
  return t.map((x, i) => `<span class="${i ? "g" : ""}">${esc(x)}.</span>`).join(" ");
}
V.beranda = () => {
  const up = upcoming(), lalu = D.agenda.filter(a => pd(a.tanggal) < today()).slice(-3).reverse();
  const {list: pl, per} = prokerSet();
  const jalan = pl.filter(p => p.status === "Berjalan");
  const lg = logoSrc(), foto = D.fotoBeranda.length > 0;
  const stat = (ikon, angka, label, href) => `<a class="stat" href="#${href}"><span class="si">${ic(ikon)}</span><span class="sv"><b>${angka}</b><span>${esc(label)}</span></span></a>`;
  const agItem = a => { const d = pd(a.tanggal), n = daysTo(d); return `<a class="ag" href="#agenda"><span class="tb"><b>${d.getDate()}</b><small>${BL3[d.getMonth()]}</small></span>
      <span class="t"><b>${esc(a.kegiatan)}</b><small>${a.waktu ? `<span>${ic("jam")} ${esc(a.waktu)}</span>` : ""}${a.tempat ? `<span>${ic("lokasi")} ${esc(a.tempat)}</span>` : ""}${!a.waktu && !a.tempat ? `<span>${esc(fd(d))}</span>` : ""}</small></span>
      ${n >= 0 ? `<span class="hari">${n === 0 ? "Hari ini" : n + " hari lagi"}</span>` : ""}</a>`; };
  const utama = D.berita.find(n => img(n.gambar)) || D.berita[0];
  const lain = D.berita.filter(n => n !== utama).slice(0, 2);
  const btItem = n => { const g = img(n.gambar); return `<a class="bt" href="#berita"><span class="th">${g ? `<img src="${esc(g)}" alt="" loading="lazy">` : ic("berita")}</span>
      <span><b>${esc(n.judul)}</b><small>${esc(fd(pd(n.tanggal)))}${n.kategori ? ` · ${esc(n.kategori)}` : ""}</small></span></a>`; };
  const feat = utama ? (() => { const g = img(utama.gambar); return `<a class="feat${g ? "" : " tanpa-gambar"}" href="#berita">${g ? `<span class="fim"><img src="${esc(g)}" alt="" loading="lazy"><span class="ftg">${esc(fd(pd(utama.tanggal)))}</span></span>` : ""}
      <span class="ftx">${utama.kategori ? `<span class="kat">${esc(utama.kategori)}</span>` : ""}<h4>${esc(utama.judul)}</h4><p>${esc(String(utama.isi || "").slice(0, 170))}${String(utama.isi || "").length > 170 ? "…" : ""}</p>${g ? "" : `<small>${esc(fd(pd(utama.tanggal)))}</small>`}</span></a>`; })() : "";
  const gal = D.galeri.filter(g => img(g.foto)).sort((a, b) => (pd(b.tanggal) || 0) - (pd(a.tanggal) || 0)).slice(0, 6);
  return `<section class="band hero-wrap"><div class="wrap">
    <div class="hero${foto ? "" : " tanpa-foto"}">
      ${foto ? `<div class="hfoto" aria-hidden="true"></div>` : ""}<div class="kawung" aria-hidden="true"></div><i class="sil1" aria-hidden="true"></i><i class="sil2" aria-hidden="true"></i>
      <div class="htext"><p class="eyebrow"><span class="eb-nama">${esc(S.nama_singkat || "GMKI Komisariat")}</span>${S.periode ? `<span class="eb-per">Periode ${esc(String(S.periode).replace("-", "–"))}</span>` : ""}</p>
        <h1>${slogan()}</h1>
        <p class="desk">${esc(S.deskripsi || "")}</p>
        <div class="row"><a class="btn gold" href="#profil">Mengenal kami ${ic("panah")}</a><a class="btn ghost" href="#agenda">Jelajahi kegiatan</a></div>
      </div>
      ${foto ? `<div class="hslide" aria-hidden="true"><span class="hidx"></span><span class="hdots"></span></div><span class="hcap" hidden></span>` : ""}
    </div>
    <div class="quick">${QUICK.map(([h, t, k]) => `<a href="#${h}" class="qk"><span class="qi">${ic(h)}</span><b>${t}</b><small>${k}</small></a>`).join("")}</div>
  </div></section>
  <section class="band rapat"><div class="wrap"><div class="stats">
      ${stat("proker", pl.length, "Program kerja " + per, "proker")}${stat("agenda", up.length, "Kegiatan mendatang", "agenda")}
      ${stat("berita", D.berita.length, "Berita & pengumuman", "berita")}${D.anggota.length ? stat("anggota", totalAnggota(), "Anggota komisariat", "anggota") : stat("dokumen", D.dokumen.length, "Dokumen organisasi", "dokumen")}</div></div></section>
  <section class="band rapat"><div class="wrap"><div class="duo">
      <div class="panel"><div class="phead"><h2>Agenda kegiatan</h2><a href="#agenda">Lihat kalender →</a></div>
        ${up.length ? `<p class="lbl">Mendatang</p>${up.slice(0, 4).map(agItem).join("")}` : lalu.length ? `<p class="lbl">Kegiatan terbaru</p>${lalu.map(agItem).join("")}` : `<p class="mut small">Belum ada kegiatan terjadwal.</p>`}</div>
      <div class="panel"><div class="phead"><h2>Berita terbaru</h2><a href="#berita">Lihat semua →</a></div>
        ${utama ? feat + `<div class="berita-lain">${lain.map(btItem).join("")}</div>` : `<p class="mut small">Belum ada berita.</p>`}</div>
    </div></div></section>
  ${gal.length ? `<section class="band rapat"><div class="wrap"><div class="gband"><div class="kawung" aria-hidden="true"></div>
      <div class="gtx"><h2>Galeri kegiatan</h2><p>Dokumentasi kegiatan komisariat.</p><a href="#galeri">Lihat semua album →</a></div>
      <div class="gstrip">${gal.map(g => `<a class="gf" href="#galeri"><img src="${esc(img(g.foto))}" alt="${esc(g.kegiatan || "Dokumentasi")}" loading="lazy"><span>${esc(g.kegiatan || "Dokumentasi")}</span></a>`).join("")}</div>
    </div></div></section>` : ""}
  <section class="band rapat"><div class="wrap"><div class="ayat"><div class="kawung" aria-hidden="true"></div><div class="atx"><span class="lbl">Motto GMKI</span><blockquote>Ut Omnes Unum Sint</blockquote><p>“Supaya mereka semua menjadi satu” · Yohanes 17:21</p></div><img src="${esc(lg)}" alt="" data-logo></div></div></section>
  <section class="band rapat"><div class="wrap"><div class="panel"><div class="phead"><h2>Program kerja ${esc(per)}</h2><a href="#proker">Lihat semua →</a></div>
      <div class="figs"><div class="fig"><b>${pl.length}</b><span>program kerja</span></div>
         <div class="fig"><b>${pl.filter(p => p.status === "Selesai").length}</b><span>terlaksana</span></div>
         <div class="fig"><b>${jalan.length}</b><span>sedang berjalan</span></div></div>
      ${statusFigs(pl)}
      ${jalan.length ? `<p class="small mut" style="margin-top:14px">Sedang berjalan: ${jalan.map(p => esc(p.program)).join(" · ")}</p>` : ""}</div></div></section>`
  + sec(head("Layanan") + services());
};

/* ---------- foto pembuka yang berganti sendiri ---------- */
// Urutan diacak tiap kunjungan; ganti tiap 7 detik; foto gagal dimuat dilewati; berhenti saat tab tak dilihat,
// dan tidak berganti sama sekali bila pengunjung meminta gerakan dikurangi.
const SLIDE = {t: null, list: [], i: -1, n: 0};
const kurangiGerak = () => !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
function hentikanSlide() { if (SLIDE.t) clearInterval(SLIDE.t); SLIDE.t = null; SLIDE.n++; }
function mulaiSlide() {
  hentikanSlide();
  const box = $(".hfoto"); if (!box) return;
  const l = D.fotoBeranda.slice();
  for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; }
  SLIDE.list = l; SLIDE.i = -1;
  majuSlide(SLIDE.n);
  if (!kurangiGerak()) SLIDE.t = setInterval(() => { if (!document.hidden) majuSlide(SLIDE.n); }, 7000);
}
function tandaSlide() {
  const n = SLIDE.list.length, idx = $(".hidx"), dots = $(".hdots"), cap = $(".hcap");
  if (idx) idx.textContent = n ? `${String(SLIDE.i + 1).padStart(2, "0")} / ${String(n).padStart(2, "0")}` : "";
  if (dots) dots.innerHTML = SLIDE.list.map((_, i) => `<i class="${i === SLIDE.i ? "on" : ""}"></i>`).join("");
  const f = SLIDE.list[SLIDE.i];
  if (cap) { cap.textContent = f && f.kegiatan ? f.kegiatan : ""; cap.hidden = !(f && f.kegiatan); }
}
function tanpaFoto() {
  hentikanSlide();
  const h = $(".hero"); if (h) h.classList.add("tanpa-foto");
  const box = $(".hfoto"); if (box) box.remove();
  [".hslide", ".hcap"].forEach(q => { const e = $(q); if (e) e.remove(); });
}
function majuSlide(sesi) {
  const box = $(".hfoto");
  if (!box || sesi !== SLIDE.n) return;
  if (!SLIDE.list.length) return tanpaFoto();
  if (SLIDE.list.length === 1 && box.querySelector("img.on")) return; // satu foto: cukup tampil sekali
  const i = (SLIDE.i + 1) % SLIDE.list.length, f = SLIDE.list[i];
  const lebar = window.innerWidth < 700 ? 900 : 1600;
  const el = new Image();
  el.alt = ""; el.decoding = "async";
  el.onload = () => {
    if (sesi !== SLIDE.n || !box.isConnected) return;
    box.appendChild(el);
    requestAnimationFrame(() => { box.querySelectorAll("img").forEach(x => x.classList.toggle("on", x === el)); });
    [...box.querySelectorAll("img")].slice(0, -2).forEach(x => x.remove());
    SLIDE.i = i; tandaSlide();
  };
  el.onerror = () => {
    if (sesi !== SLIDE.n) return;
    const k = SLIDE.list.indexOf(f); if (k >= 0) SLIDE.list.splice(k, 1);
    if (k >= 0 && k <= SLIDE.i) SLIDE.i--;
    if (!SLIDE.list.length) return tanpaFoto();
    tandaSlide();
    if (!box.querySelector("img.on")) majuSlide(sesi);
  };
  el.src = thumb(f.id, lebar);
}

/* ---------- keanggotaan: hanya jumlah, tanpa nama ---------- */
const totalAnggota = () => D.anggota.reduce((t, x) => t + x.jumlah, 0);
const WARNA_PRODI = 4; // 4 warna kategori yang sudah diuji aman buta warna; sisanya digabung "Lainnya"
function prodiUrut() { // urutan pertama muncul di sheet: warna mengikuti prodi, bukan peringkat
  const o = []; for (const x of D.anggota) if (!o.includes(x.prodi)) o.push(x.prodi); return o;
}
function skala(max) { // batas atas sumbu yang "rapi" + 4 garis bantu
  if (max <= 4) return {top: 4, step: 1};
  const kasar = max / 4, p = Math.pow(10, Math.floor(Math.log10(kasar))), f = kasar / p;
  const step = (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * p;
  return {top: step * Math.ceil(max / step), step};
}
V.anggota = () => {
  const intro = `<div class="head"><div><h2>Keanggotaan</h2><p class="mut" style="margin:6px 0 0;max-width:62ch">Jumlah anggota GMKI Komisariat FK-FKG Unhas menurut program studi dan angkatan. Nama dan data pribadi anggota tidak ditampilkan.</p></div></div>`;
  const ajak = `<div class="panel ajak"><div><h3>Ingin bergabung?</h3><p class="small mut" style="margin:0">Pendaftaran dan kartu anggota digital GMKI melalui platform resmi GMKI pusat.</p></div>${btn(url(S.link_daftar_anggota), "Daftar di gmki.or.id", "blue")}</div>`;
  if (!D.anggota.length) return sec(intro + `<div class="empty ang-kosong">Data keanggotaan sedang disiapkan.</div><div style="margin-top:16px">${ajak}</div>`);
  const urut = prodiUrut(), lain = urut.length > WARNA_PRODI ? urut.slice(WARNA_PRODI) : [];
  const grup = p => lain.includes(p) ? "Lainnya" : p;
  const seri = urut.filter(p => !lain.includes(p)).concat(lain.length ? ["Lainnya"] : []);
  const kelas = n => n === "Lainnya" ? "sx" : "s" + (seri.indexOf(n) + 1);
  const angk = [...new Set(D.anggota.map(x => x.angkatan))].sort();
  const per = a => { const m = new Map(seri.map(n => [n, 0])); D.anggota.filter(x => x.angkatan === a).forEach(x => m.set(grup(x.prodi), m.get(grup(x.prodi)) + x.jumlah)); return m; };
  const tot = totalAnggota();
  const kol = angk.map(a => { const m = per(a), t = [...m.values()].reduce((s, v) => s + v, 0); return {a, m, t}; });
  const {top, step} = skala(Math.max(...kol.map(k => k.t)));
  const garis = []; for (let v = 0; v <= top + 1e-9; v += step) garis.push(v);
  const fmt = v => Number.isInteger(v) ? String(v) : v.toFixed(1).replace(".", ",");
  const legend = `<div class="lg">${seri.map(n => `<span class="lg-item"><i class="${kelas(n)}"></i>${esc(n)}</span>`).join("")}</div>`;
  const kolom = kol.map(({a, m, t}) => {
    const isi = seri.filter(n => m.get(n) > 0);
    const rinci = isi.map(n => `${n} ${m.get(n)}`).join(", ");
    return `<div class="kolom" data-angkatan="${esc(a)}" tabindex="0" role="img" aria-label="${esc(`Angkatan ${a}: ${t} anggota. ${rinci}`)}">
      <div class="kbar" style="height:${(t / top * 100).toFixed(2)}%"><span class="ktot">${t}</span>
        ${isi.slice().reverse().map(n => `<i class="seg ${kelas(n)}" style="flex-grow:${m.get(n)}"></i>`).join("")}</div>
      <div class="tip" role="presentation"><b>Angkatan ${esc(a)}</b>${isi.map(n => `<span><i class="${kelas(n)}"></i>${esc(n)}<em>${m.get(n)}</em></span>`).join("")}<span class="tt">Total<em>${t}</em></span></div>
      <span class="klab">${esc(a)}</span></div>`;
  }).join("");
  const vchart = `<div class="vchart" style="--n:${angk.length}"><div class="ygrid">${garis.slice().reverse().map(v => `<div><span>${fmt(v)}</span></div>`).join("")}</div><div class="kols">${kolom}</div></div>`;
  const totP = new Map(); for (const x of D.anggota) totP.set(x.prodi, (totP.get(x.prodi) || 0) + x.jumlah);
  const maxP = Math.max(...totP.values());
  const hbars = [...totP].sort((x, y) => y[1] - x[1] || urut.indexOf(x[0]) - urut.indexOf(y[0])).map(([p, j]) =>
    `<div class="hbar" data-prodi="${esc(p)}" tabindex="0" role="img" aria-label="${esc(`${p}: ${j} anggota (${Math.round(j / tot * 100)}%)`)}"><span class="hlab">${esc(p)}</span>
      <span class="htrack"><i class="hfill ${kelas(grup(p))}" style="width:${(j / maxP * 100).toFixed(2)}%"></i><b class="hval">${j}</b></span>
      <span class="tip" role="presentation"><b>${esc(p)}</b><span>${j} anggota<em>${Math.round(j / tot * 100)}%</em></span></span></div>`).join("");
  const tabel = `<details class="ang-tabel"><summary>Lihat dalam bentuk tabel</summary><div class="tabwrap"><table>
      <thead><tr><th scope="col">Program studi</th>${angk.map(a => `<th scope="col">${esc(a)}</th>`).join("")}<th scope="col">Total</th></tr></thead>
      <tbody>${urut.map(p => `<tr><th scope="row">${esc(p)}</th>${angk.map(a => { const r = D.anggota.find(x => x.prodi === p && x.angkatan === a); return `<td>${r ? r.jumlah : "–"}</td>`; }).join("")}<td><b>${totP.get(p)}</b></td></tr>`).join("")}
      <tr class="jml"><th scope="row">Total</th>${kol.map(k => `<td>${k.t}</td>`).join("")}<td>${tot}</td></tr></tbody></table></div></details>`;
  const kapan = S.anggota_diperbarui ? `<p class="small mut" style="margin:12px 0 0">Data per ${esc(fd(pd(S.anggota_diperbarui)) || S.anggota_diperbarui)}.</p>` : "";
  const rentang = angk.length > 1 ? `${angk[0]}–${angk[angk.length - 1]}` : angk[0];
  return sec(intro + `<div class="stats st3">
      <div class="stat c4"><span class="si">${ic("anggota")}</span><b class="ang-total">${tot}</b><span>Anggota komisariat</span></div>
      <div class="stat c1"><span class="si">${ic("profil")}</span><b class="ang-prodi">${totP.size}</b><span>Program studi</span></div>
      <div class="stat c2"><span class="si">${ic("agenda")}</span><b class="ang-angkatan">${angk.length}</b><span>Angkatan (${esc(rentang)})</span></div></div>
    <div class="duo ang-duo">
      <div class="panel"><div class="phead"><h2>Anggota per angkatan</h2></div>${legend}${vchart}</div>
      <div class="panel"><div class="phead"><h2>Anggota per program studi</h2></div><div class="hbars">${hbars}</div>${tabel}${kapan}</div>
    </div><div style="margin-top:16px">${ajak}</div>`);
};

const adaPeriode = x => String(x.periode || "").trim() !== "";
const pengurusBerjalan = () => D.pengurus.filter(p => !adaPeriode(p) || pk(p.periode) === pk(S.periode));
V.profil = () => {
  const misi = String(S.misi || "").split(/\n|;/).map(s => s.trim()).filter(Boolean);
  const sej = String(S.sejarah || "").split(/\n+/).filter(Boolean);
  return sec(`<div class="two"><div><h1>Tentang kami</h1><p class="mut">${esc(S.nama_lengkap || "")}</p>
      ${sej.map(p => `<p>${esc(p)}</p>`).join("")}</div>
      <div class="visi"><h3>Visi</h3><p>${esc(S.visi || "")}</p>${misi.length ? `<h3>Misi</h3><ol>${misi.map(m => `<li>${esc(m)}</li>`).join("")}</ol>` : ""}</div></div>`)
  + sec(head(`Struktur pengurus ${S.periode || ""}`)
      + (pengurusBerjalan().length ? `<div class="people">${pengurusBerjalan().map((p, i) => { const f = img(p.foto); return `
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

const short = (s, e) => {
  const d1 = s.getDate(), m1 = BL3[s.getMonth()], yy = d => String(d.getFullYear()).slice(2);
  if (+s === +e) return `${d1} ${m1}`;
  if (s.getFullYear() === e.getFullYear() && s.getMonth() === e.getMonth()) return `${d1}–${e.getDate()} ${m1}`;
  if (s.getFullYear() === e.getFullYear()) return `${d1} ${m1} – ${e.getDate()} ${BL3[e.getMonth()]}`;
  return `${d1} ${m1} ${yy(s)} – ${e.getDate()} ${BL3[e.getMonth()]} ${yy(e)}`;
};
/* ---------- jejak masa bakti ---------- */
// Isi satu laci: baris berkolom Periode masuk lacinya; tanpa Periode, masuk menurut Tanggal di rentang masa bakti.
function isiLaci(m) {
  const p = pk(m.periode), a = pd(m.mulai), z = pd(m.selesai), berjalan = p === pk(S.periode);
  const masuk = x => adaPeriode(x) ? pk(x.periode) === p : (() => { const d = pd(x.tanggal); return !!(d && a && z && d >= a && d <= z); })();
  const mulai = x => pd(x.mulai) || pd(x.selesai);
  return {
    pengurus: D.pengurus.filter(x => adaPeriode(x) ? pk(x.periode) === p : berjalan),
    proker: D.proker.filter(x => pk(x.periode) === p).map((x, i) => ({x, i}))
      .sort((u, v) => { const s = mulai(u.x), t = mulai(v.x); return s && t ? (s - t) || (u.i - v.i) : s ? -1 : t ? 1 : u.i - v.i; }).map(o => o.x),
    berita: D.berita.filter(masuk),
    galeri: D.galeri.filter(masuk),
    dokumen: D.dokumen.filter(masuk),
  };
}
function bagianLaci(kunci, judul, items, isi) {
  if (!items.length) return "";
  return `<div class="lbag" data-bag="${kunci}"><h3>${esc(judul)}</h3>${items.map((x, i) => `<div class="lbut"${i >= 3 ? " hidden" : ""}>${isi(x)}</div>`).join("")}`
    + (items.length > 3 ? `<button type="button" class="lihat">Lihat semua (${items.length})</button>` : "") + `</div>`;
}
function laciHtml(m, terbuka) {
  const L = isiLaci(m), berjalan = pk(m.periode) === pk(S.periode), slug = pk(m.periode);
  const a = pd(m.mulai), z = pd(m.selesai);
  const ringkas = [[L.proker.length, "proker"], [L.berita.length, "berita"], [L.galeri.length, "dokumentasi"]].filter(x => x[0]).map(x => x.join(" ")).join(" · ");
  const sub = [a && z ? `${fd(a)} – ${fd(z)}` : "", ringkas].filter(Boolean).join(" · ");
  const label = berjalan ? "Berjalan" : "Selesai";
  const waktu = p => { const s = pd(p.mulai) || pd(p.selesai), e = pd(p.selesai) || s; return s ? fd(s) + (e && +e !== +s ? " – " + fd(e) : "") : "Tanggal belum ditentukan"; };
  const isi = [
    bagianLaci("pengurus", "Susunan pengurus", L.pengurus, p => `<b>${esc(p.nama)}</b><small>${esc([p.jabatan, p.bidang].filter(Boolean).join(" · "))}</small>`),
    bagianLaci("proker", "Program kerja", L.proker, p => `<div class="lt"><b>${esc(p.program)}</b><small>${esc(waktu(p))}${p.bidang ? " · " + esc(p.bidang) : ""}</small></div><span class="pill ${p.status}">${esc(p.status)}</span>`),
    bagianLaci("berita", "Berita", L.berita, x => `<b>${esc(x.judul)}</b><small>${esc(fd(pd(x.tanggal)))}${x.kategori ? " · " + esc(x.kategori) : ""}</small>`),
    bagianLaci("galeri", "Dokumentasi", L.galeri, x => { const f = img(x.foto); return `<div class="lfoto">${f ? `<img src="${esc(f)}" alt="" loading="lazy">` : ""}</div><b>${esc(x.kegiatan || "Dokumentasi")}</b><small>${esc([fd(pd(x.tanggal)), x.keterangan].filter(Boolean).join(" · "))}</small>`; }),
    bagianLaci("dokumen", "Dokumen", L.dokumen, x => { const t = url(x.tautan); const j = `<b>${esc(x.judul)}</b>`; return `${t ? `<a href="${esc(t)}" target="_blank" rel="noopener">${j}</a>` : j}<small>${esc([x.kategori, x.nomor].filter(Boolean).join(" · "))}</small>`; }),
  ].join("");
  return `<div class="laci${berjalan ? " now" : ""}" data-per="${esc(m.periode)}">
    <button type="button" class="laci-h" aria-expanded="${terbuka}" aria-controls="laci-${slug}"><span class="lt"><b>Masa Bakti ${esc(m.periode.replace("-", "/"))}</b><small>${esc(sub)}</small></span><span class="pill ${label}">${label}</span><span class="chev" aria-hidden="true"></span></button>
    <div class="laci-isi" id="laci-${slug}"${terbuka ? "" : " hidden"}>${isi || `<p class="small mut">Belum ada isi untuk masa bakti ini.</p>`}</div></div>`;
}
V.jejak = sub => {
  const list = D.masaBakti;
  const intro = `<h1>Jejak masa bakti</h1><p class="mut">Perjalanan setiap kepengurusan komisariat: pengurus, program kerja, berita, dokumentasi, dan dokumen. Ketuk satu masa bakti untuk membukanya.</p>`;
  if (!list.length) return sec(intro + empty("Daftar masa bakti belum diisi."));
  const pilih = sub && list.some(m => pk(m.periode) === pk(sub)) ? pk(sub) : pk(S.periode);
  return sec(intro + `<div class="lacis">${list.map(m => laciHtml(m, pk(m.periode) === pilih)).join("")}</div>`);
};

/* ---------- kalender (agenda + proker) ---------- */
const HR3 = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];
const KATC = [[/ibadah/, "#7C3AED"], [/pa|marga|kelompok/, "#DB2777"], [/rapat|pleno/, "#475569"], [/kader/, "#2563EB"],
  [/latih|training/, "#0891B2"], [/layan|aksi|baksos|sosial/, "#16A34A"], [/bersama|rekreasi/, "#EA580C"]];
const katColor = k => (KATC.find(([r]) => r.test(String(k || "").toLowerCase())) || [0, "#94A3B8"])[1];
const STCOL = {Selesai: "#16A34A", Berjalan: "#2563EB", Rencana: "#94A3B8", Batal: "#DC2626"};
const PROKER_C = "#DC2626";
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const addD = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const monday = d => addD(d, -((d.getDay() + 6) % 7));
const sameD = (a, b) => a && b && +a === +b;
const relDay = d => { const n = daysTo(d); return n === 0 ? "Hari ini" : n === 1 ? "Besok" : n === -1 ? "Kemarin" : n > 1 ? "H-" + n : ""; };
const fdS = d => `${HR3[d.getDay()]}, ${d.getDate()} ${BL3[d.getMonth()]} ${d.getFullYear()}`;
const LONG = 31; // program lebih panjang dari ini hanya ditandai pada hari mulai & selesai

function calItems(mode, prokerList) {
  const out = [];
  if (mode === "semua") for (const a of D.agenda) {
    const d = pd(a.tanggal);
    out.push({kind: "agenda", s: d, e: d, title: a.kegiatan, cat: a.kategori || "Kegiatan", color: katColor(a.kategori),
      time: a.waktu || "", sub: [a.tempat, a.keterangan].filter(Boolean).join(" · "), place: a.tempat || "", note: a.keterangan || ""});
  }
  for (const p of prokerList) {
    if (p.status === "Batal" && mode === "semua") continue;
    const s = pd(p.mulai) || pd(p.selesai), e = pd(p.selesai) || s;
    if (!s) continue;
    out.push({kind: "proker", s, e: e < s ? s : e, title: p.program, cat: p.status, status: p.status,
      color: mode === "semua" ? PROKER_C : STCOL[p.status], time: "", bidang: p.bidang || "",
      sub: [p.bidang, p.penanggung_jawab].filter(Boolean).join(" · "), note: p.keterangan || ""});
  }
  return out;
}
const isLong = it => (it.e - it.s) / 864e5 + 1 > LONG;
// apakah item "menandai" hari d di grid (titik / garis tepi)
const marks = (it, d) => isLong(it) ? (sameD(it.s, d) || sameD(it.e, d)) : (d >= it.s && d <= it.e);
const onDay = (it, d) => d >= it.s && d <= it.e;

function itemRow(it, d) {
  const range = +it.s !== +it.e;
  const tm = it.kind === "agenda" ? (it.time || "") : (range ? short(it.s, it.e) : "Sehari");
  const tag = it.kind === "proker"
    ? `<span class="pill ${esc(it.status)}">${esc(it.status)}</span>`
    : `<span class="ctag" style="--c:${it.color}">${esc(it.cat)}</span>`;
  const pos = it.kind === "proker" && range ? (sameD(d, it.s) ? "Mulai · " : sameD(d, it.e) ? "Selesai · " : "Berlangsung · ") : "";
  return `<div class="ci"><div class="ct">${esc(tm)}</div><div class="cb"><b><i class="sq" style="background:${it.color}"></i>${esc(it.title)}</b>
    <small>${esc(pos)}${it.kind === "proker" ? "Program kerja" + (it.sub ? " · " : "") : ""}${esc(it.sub)}</small>${it.kind === "proker" && it.note ? `<small class="ket">${esc(it.note)}</small>` : ""}</div>${tag}</div>`;
}
function dayCard(items, d, opts = {}) {
  const here = items.filter(it => onDay(it, d) && (marks(it, d) || opts.withLong));
  const longRun = opts.withLong || opts.noLong ? [] : items.filter(it => onDay(it, d) && !marks(it, d));
  const r = relDay(d);
  return `<div class="cday"><div class="ch">${esc(fdS(d))}${r ? ` · <span class="${r === "Hari ini" ? "now" : ""}">${r}</span>` : ""}</div>
    ${here.length ? here.map(it => itemRow(it, d)).join("") : `<div class="cn">Tidak ada kegiatan.</div>`}
    ${longRun.length ? `<div class="crun"><small>Program berjalan: ${longRun.map(it => esc(it.title)).join(" · ")}</small></div>` : ""}</div>`;
}

function calendar(id, items, legend, opts = {}) {
  const st = state.cal[id] || (state.cal[id] = {m: null, d: null, tab: "bulan"});
  const t = today();
  if (st.m === null) {
    // bulan awal: bulan ini; jika kosong, bulan terdekat yang ada kegiatannya
    const inMonth = (m) => items.some(it => it.s <= new Date(m.getFullYear(), m.getMonth() + 1, 0) && it.e >= m);
    let m = new Date(t.getFullYear(), t.getMonth(), 1);
    if (!inMonth(m) && items.length) {
      const near = items.slice().sort((a, b) => Math.min(Math.abs(a.s - t), Math.abs(a.e - t)) - Math.min(Math.abs(b.s - t), Math.abs(b.e - t)))[0];
      const ref = near.e < t ? near.e : near.s;
      m = new Date(ref.getFullYear(), ref.getMonth(), 1);
    }
    st.m = iso(m);
  }
  const m0 = pd(st.m), y = m0.getFullYear(), mo = m0.getMonth();
  const last = new Date(y, mo + 1, 0);
  if (!st.d || pd(st.d).getMonth() !== mo || pd(st.d).getFullYear() !== y) {
    const first = Array.from({length: last.getDate()}, (_, i) => new Date(y, mo, i + 1)).find(d => items.some(it => marks(it, d)));
    st.d = iso(t.getMonth() === mo && t.getFullYear() === y ? t : (first || m0));
  }
  const sel = pd(st.d);
  const tabs = opts.tabs !== false ? `<div class="ctabs">${[["bulan", "Kalender"], ["minggu", "Minggu"], ["daftar", "Daftar"]].map(([k, l]) =>
    `<button type="button" class="${st.tab === k ? "on" : ""}" data-cal="${id}" data-caltab="${k}">${l}</button>`).join("")}</div>` : "";
  let body = "";
  if (st.tab === "minggu") {
    const w0 = monday(sel), days = Array.from({length: 7}, (_, i) => addD(w0, i));
    body = `<div class="cwnav"><button type="button" class="chip" data-cal="${id}" data-calwk="-1">‹ Minggu</button>
      <button type="button" class="chip" data-cal="${id}" data-calwk="0">Hari ini</button>
      <button type="button" class="chip" data-cal="${id}" data-calwk="1">Minggu ›</button>
      <span class="small mut">${esc(fdS(days[0]))} – ${esc(fdS(days[6]))}</span></div>
      ${(() => { const run = items.filter(it => isLong(it) && it.s <= days[6] && it.e >= days[0] && !days.some(d => marks(it, d)));
        return run.length ? `<p class="small mut" style="margin:-4px 0 12px">Program berjalan minggu ini: ${run.map(it => esc(it.title)).join(" · ")}</p>` : ""; })()}
      ${days.map(d => dayCard(items, d, {noLong: true})).join("")}`;
  } else if (st.tab === "daftar") {
    body = opts.list ? opts.list() : "";
  } else {
    const start = monday(new Date(y, mo, 1));
    const cells = [];
    for (let d = start; d <= last || cells.length % 7; d = addD(d, 1)) cells.push(d);
    const grid = cells.map(d => {
      if (d.getMonth() !== mo) return `<div class="cc ox"></div>`;
      const hit = items.filter(it => marks(it, d));
      const dots = hit.filter(it => !(opts.outline && it.kind === "proker"));
      const ring = opts.outline && hit.some(it => it.kind === "proker");
      const wk = d.getDay() === 0 || d.getDay() === 6;
      const cls = ["cc", wk ? "wk" : "", ring ? "ring" : "", sameD(d, t) ? "tdy" : "", sameD(d, sel) ? "sel" : ""].filter(Boolean).join(" ");
      const uniq = [...new Set(dots.map(it => it.color))].slice(0, 4);
      return `<button type="button" class="${cls}" data-cal="${id}" data-calday="${iso(d)}" aria-label="${esc(fdS(d))}${hit.length ? ", " + hit.length + " kegiatan" : ""}">
        <b>${d.getDate()}</b><span class="dots">${uniq.map(c => `<i style="background:${c}"></i>`).join("")}</span></button>`;
    }).join("");
    body = `<div class="cmnav"><button type="button" class="cnb" data-cal="${id}" data-calnav="-1" aria-label="Bulan sebelumnya">‹</button>
        <b>${BLN[mo]} ${y}</b>
        <button type="button" class="cnb" data-cal="${id}" data-calnav="1" aria-label="Bulan berikutnya">›</button></div>
      <div class="cgrid card"><div class="cdh">${["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"].map(h => `<span>${h}</span>`).join("")}</div>
        <div class="cdays">${grid}</div></div>
      <div class="cleg">${legend}${sameD(sel, t) ? "" : ` <button type="button" class="chip" data-cal="${id}" data-calnav="0">Kembali ke hari ini</button>`}</div>
      ${dayCard(items, sel)}`;
  }
  return tabs + body;
}

function icsFile(items, name) {
  const pad = n => String(n).padStart(2, "0");
  const dv = d => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}`;
  const zt = d => d.toISOString().replace(/[-:]/g, "").replace(/\.\d+/, "");
  const ie = s => String(s || "").replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");
  const fold = l => { const o = []; while (l.length > 73) { o.push(l.slice(0, 73)); l = " " + l.slice(73); } o.push(l); return o.join("\r\n"); };
  const now = zt(new Date());
  const L = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//GMKI Komisariat FK-FKG Unhas//Kalender//ID", "CALSCALE:GREGORIAN", "METHOD:PUBLISH", "X-WR-CALNAME:" + ie(name), "X-WR-TIMEZONE:Asia/Makassar"];
  items.forEach((it, i) => {
    L.push("BEGIN:VEVENT", `UID:${dv(it.s)}-${i}-${key(it.title).slice(0, 30)}@gmki-kkg-unhas`, "DTSTAMP:" + now);
    const tm = [...String(it.time || "").matchAll(/(\d{1,2})[.:](\d{2})/g)].map(x => [+x[1], +x[2]]).filter(([h, m]) => h < 24 && m < 60);
    if (it.kind === "agenda" && tm.length) {
      const at = ([h, m]) => new Date(Date.UTC(it.s.getFullYear(), it.s.getMonth(), it.s.getDate(), h - 8, m));
      const a = at(tm[0]); let b = tm[1] ? at(tm[1]) : new Date(+a + 2 * 36e5); if (b <= a) b = new Date(+a + 2 * 36e5);
      L.push("DTSTART:" + zt(a), "DTEND:" + zt(b));
    } else L.push("DTSTART;VALUE=DATE:" + dv(it.s), "DTEND;VALUE=DATE:" + dv(addD(it.e, 1)));
    L.push("SUMMARY:" + ie(it.kind === "proker" ? "[Proker] " + it.title : it.title));
    if (it.place) L.push("LOCATION:" + ie(it.place));
    const desc = [it.kind === "proker" ? "Program kerja · " + it.status : it.cat, it.time, it.kind === "proker" ? it.sub : it.note].filter(Boolean).join("\n");
    if (desc) L.push("DESCRIPTION:" + ie(desc));
    L.push("END:VEVENT");
  });
  L.push("END:VCALENDAR");
  return L.map(fold).join("\r\n");
}
function unduhIcs() {
  const msg = $("#ics-msg");
  try {
    const items = calItems("semua", D.proker).filter(it => it.e >= addD(today(), -31));
    const blob = new Blob([icsFile(items, S.nama_singkat || "GMKI Komisariat")], {type: "text/calendar;charset=utf-8"});
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = "Kalender GMKI Komisariat FK-FKG.ics";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    if (msg) msg.textContent = `File kalender berisi ${items.length} kegiatan sudah diunduh. Buka file itu untuk menambahkannya ke Google Calendar atau Kalender iPhone.`;
  } catch (e) { if (msg) msg.textContent = "File kalender tidak bisa diunduh dari browser ini. Coba buka website di Chrome atau Safari."; }
}

function agendaList() {
  const up = upcoming(), past = D.agenda.filter(a => pd(a.tanggal) < today()).reverse();
  let last = "", html = "";
  for (const a of up) { const d = pd(a.tanggal), m = `${BLN[d.getMonth()]} ${d.getFullYear()}`; if (m !== last) { html += `<div class="month">${m}</div>`; last = m; } html += evItem(a); }
  return (html || empty("Belum ada kegiatan mendatang."))
    + (past.length ? `<details style="margin-top:20px"><summary>Kegiatan yang sudah lewat (${past.length})</summary>${past.map(evItem).join("")}</details>` : "");
}

V.agenda = () => {
  const items = calItems("semua", D.proker);
  const cats = [...new Set(D.agenda.map(a => a.kategori || "Kegiatan"))];
  const legend = cats.map(c => `<span><i style="background:${katColor(c)}"></i>${esc(c)}</span>`).join("")
    + `<span><i class="ringk"></i>Ada program kerja</span>`;
  const kal = url(S.link_kalender), ikut = url(S.link_ikuti_kalender), ical = url(S.link_ical_kalender);
  const tombolIkut = (ikut ? `<a class="btn blue" href="${esc(ikut)}" target="_blank" rel="noopener">Ikuti di Google Calendar</a>` : "")
    + (ical ? `<a class="btn line" href="${esc(ical.replace(/^https:/i, "webcal:"))}">Ikuti di kalender HP lain</a>` : "");
  return sec(`<h1>Kalender kegiatan</h1><p class="mut">Agenda dan program kerja komisariat. Ketuk tanggal untuk melihat kegiatannya.</p>
    ${calendar("agenda", items, legend, {outline: true, list: agendaList})}
    ${tombolIkut ? `<div class="card cics"><h3>🔔 Ikuti kalender komisariat</h3>
      <p class="small mut">Ikuti sekali, lalu setiap kegiatan baru atau perubahan jadwal muncul sendiri di kalender HP-mu.</p>
      <div class="row">${tombolIkut}</div></div>` : ""}
    <div class="card cics"><h3>📥 Simpan ke kalender HP</h3>
      <p class="small mut">Unduh file kalender berisi agenda dan program kerja komisariat, lalu buka untuk menambahkannya ke Google Calendar atau Kalender iPhone. File ini salinan saat diunduh; jika jadwal berubah, unduh ulang.</p>
      <div class="row"><button type="button" class="btn blue" id="ics">Unduh kalender (.ics)</button>${kal ? `<a class="btn line" href="${esc(kal)}" target="_blank" rel="noopener">Buka Google Calendar</a>` : ""}</div>
      <p class="small mut" id="ics-msg" style="margin-top:8px"></p></div>`);
};

V.proker = () => {
  const {list: base, per, periods, fallback} = prokerSet();
  if (!base.length) return sec(`<h1>Program kerja</h1>` + empty("Belum ada program kerja."));
  const bids = [...new Set(base.map(p => p.bidang || "Lainnya"))];
  const fb = state.bid, fs = state.st;
  const list = base.filter(p => (!fb || (p.bidang || "Lainnya") === fb) && (!fs || p.status === fs));
  const items = calItems("proker", list);
  const legend = STATUS.map(s => `<span><i style="background:${STCOL[s]}"></i>${s}</span>`).join("");
  const rows = bids.filter(bd => !fb || bd === fb).map(bd => {
    const its = list.filter(p => (p.bidang || "Lainnya") === bd);
    if (!its.length) return "";
    return `<div class="grp">${esc(bd)}</div>` + its.map(p => {
      const s = pd(p.mulai) || pd(p.selesai), e = pd(p.selesai) || s;
      const when = s ? esc(fd(s)) + (e && +e !== +s ? " – " + esc(fd(e)) : "") : "Tanggal belum ditentukan";
      return `<div class="prow"><div><b>${esc(p.program)}</b><small>${esc(p.penanggung_jawab || "")}${p.penanggung_jawab ? " · " : ""}${when}</small>${p.keterangan ? `<span class="ket">${esc(p.keterangan)}</span>` : ""}</div><span class="pill ${p.status}">${p.status}</span></div>`;
    }).join("");
  }).join("");
  return sec(`<h1>Program kerja</h1><p class="mut">Periode ${esc(per)}.</p>
    ${fallback ? `<p class="small" style="background:var(--sky);padding:10px 14px;border-radius:10px">Program kerja periode ${esc(S.periode || "")} belum diisi, jadi yang ditampilkan adalah periode ${esc(per)}.</p>` : ""}
    ${statusFigs(base)}
    ${periods.length > 1 ? `<div class="chips" style="margin-top:20px">${periods.map(c => `<button class="chip${pk(c) === pk(per) ? " on" : ""}" data-per="${esc(c)}">Periode ${esc(c)}</button>`).join("")}</div>` : ""}
    <div class="chips"${periods.length > 1 ? "" : ' style="margin-top:20px"'}>${["", ...bids].map(c => `<button class="chip${c === (fb || "") ? " on" : ""}" data-bid="${esc(c)}">${esc(c || "Semua bidang")}</button>`).join("")}</div>
    <div class="chips">${["", ...STATUS].map(c => `<button class="chip${c === (fs || "") ? " on" : ""}" data-st="${esc(c)}">${esc(c || "Semua status")}</button>`).join("")}</div>
    <div style="margin-top:18px">${calendar("proker", items, legend, {tabs: false})}</div>
    <p class="small mut" style="margin-top:8px">Program yang berlangsung lebih dari sebulan hanya ditandai pada tanggal mulai dan selesai.</p>`)
  + sec(head("Daftar program kerja") + (rows || empty("Tidak ada program dengan filter ini.")), "alt");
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

// Album = nama kegiatan; tanggal album = tanggal foto paling awal; album terbaru di atas.
V.galeri = () => {
  const peta = new Map();
  for (const g of D.galeri) { const k = g.kegiatan || "Dokumentasi"; if (!peta.has(k)) peta.set(k, []); peta.get(k).push(g); }
  const album = [...peta].map(([k, items]) => {
    const tgl = items.map(g => pd(g.tanggal)).filter(Boolean).sort((a, b) => a - b)[0] || null;
    return {k, tgl, items: items.slice().sort((a, b) => (pd(b.tanggal) || 0) - (pd(a.tanggal) || 0))};
  }).sort((a, b) => (b.tgl || 0) - (a.tgl || 0));
  return sec(`<h1>Galeri kegiatan</h1>` + (album.length ? album.map(({k, tgl, items}) => `<div class="album">
    <h3><span class="anama">${esc(k)}</span> <span class="small mut">${esc(tgl ? fd(tgl) : "")}${items.some(g => img(g.foto)) ? ` · ${items.filter(g => img(g.foto)).length} foto` : ""}</span></h3>
    <div class="gal">${items.map((g, i) => {
      const f = img(g.foto), full = url(g.foto);
      return `<a class="ph ph${i % 4}" ${full ? `href="${esc(full)}" target="_blank" rel="noopener"` : ""}>${f ? `<img src="${esc(f)}" alt="${esc(g.keterangan || k)}" loading="lazy">` : ""}<span>${esc(g.keterangan || "")}</span></a>`;
    }).join("")}</div></div>`).join("") : empty("Belum ada foto.")));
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
    ${full ? `<div class="card"><h3>Permohonan surat</h3><p class="small mut">Ajukan surat atas nama pengurus atau kepanitiaan. Setiap permohonan ditinjau Sekretaris, dan statusnya bisa dicek dengan kode permohonan.</p><div class="row">${btn(formulir("link_form_surat", "surat.html"), "Ajukan permohonan", "blue", false)}<a href="#layanan" class="small">Cek status →</a></div></div>` : ""}
    ${full ? `<div class="card"><h3>Peminjaman barang</h3><p class="small mut">Pinjam barang inventaris komisariat untuk kegiatan, gratis. Ajukan paling lambat 2 hari sebelum tanggal pakai.</p><div class="row">${btn(formulir("link_form_pinjam", "pinjam.html"), "Ajukan peminjaman", "blue", false)}<a href="#layanan" class="small">Lihat barang &amp; cek status →</a></div></div>` : ""}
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
    <div class="row">${btn(formulir("link_form_surat", "surat.html"), "Ajukan permohonan", "blue", false)}</div>
    <form id="cek" class="cek" novalidate>
      <label for="kode">Cek status permohonan</label>
      <div class="row"><input id="kode" name="kode" placeholder="Contoh: PS-0001" autocomplete="off" inputmode="text"><button class="btn blue" type="submit">Cek</button></div>
      <p class="small mut">Kode yang sama juga bisa dipakai pihak penerima untuk memastikan keaslian nomor surat. Kirim ulang PDF dan riwayat permohonan tersedia di halaman Layanan Surat, menu "Status & riwayat"${formulir("link_form_surat", "surat.html") ? ` (<a href="surat.html">buka</a>)` : ""}.</p>
      <div id="hasil" aria-live="polite"></div>
    </form>
  </section>` + pinjamSection())
  + sec(`<h2 style="margin-bottom:20px">Layanan lain</h2>` + services(false), "alt");

const STJ = {"Diajukan": "amber", "Disetujui": "Berjalan", "Dipinjam": "Berjalan", "Dikembalikan": "Selesai", "Ditolak": "Batal", "Bermasalah": "Batal"};
const IKON_BARANG = `<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5z"/><path d="m3 7.5 9 4.5 9-4.5M12 12v9"/></svg>`;
function barangCard(x) {
  const f = img(x.foto), ada = num(x.tersedia_hari_ini), smp = pd(x.dipinjam_sampai);
  const st = ada > 0 ? `<span class="pill Selesai">Tersedia ${ada}</span>`
    : `<span class="pill amber">${smp ? "Dipinjam sampai " + esc(fd(smp)) : "Sedang dipinjam"}</span>`;
  return `<div class="barang"><div class="bfoto">${f ? `<img src="${esc(f)}" alt="" loading="lazy" referrerpolicy="no-referrer">` : IKON_BARANG}</div>
    <div><b>${esc(x.nama_barang)}</b><span class="small mut">${esc(x.kategori || "")}${x.kategori ? " · " : ""}${num(x.jumlah)} unit${key(x.kondisi) === "rusak_ringan" ? " · rusak ringan" : ""}</span><div>${st}</div></div></div>`;
}
function pinjamSection() {
  const tp = url(S.link_template_permohonan), tn = url(S.link_template_pernyataan), cad = url(S.link_form_pinjam_cadangan);
  return `<section class="card pinjam">
    <h2>Peminjaman barang</h2>
    <p class="mut">Barang inventaris komisariat bisa dipinjam lembaga, kepanitiaan, maupun perorangan — gratis. Setiap pengajuan dipertimbangkan Kabid terkait, lalu diputuskan Ketua atau Sekretaris Komisariat.</p>
    <ul class="aturan-pinjam">
      <li>Ajukan paling lambat <b>H-2</b> sebelum tanggal pakai</li>
      <li>Lama pinjam maksimal <b>7 hari</b></li>
      <li>Gratis, lampirkan <b>surat permohonan</b> (PDF, maks. 10 MB)</li>
      <li>Jaminan: <b>KTM</b> penanggung jawab + <b>surat pernyataan ganti rugi</b></li>
      <li>Keputusan paling lambat <b>1×24 jam</b></li>
    </ul>
    <ol class="steps">
      <li><b>Isi formulir</b><span>Pilih barang dan tanggal, unggah surat permohonan, lalu verifikasi email. Kode PJM-xxxx dikirim ke email Anda.</span></li>
      <li><b>Pertimbangan &amp; keputusan</b><span>Kabid terkait memberi pertimbangan, lalu Ketua atau Sekretaris memutuskan.</span></li>
      <li><b>Ambil barang</b><span>Logistik menghubungi Anda lewat WhatsApp. Serahkan KTM dan surat pernyataan bertanda tangan.</span></li>
      <li><b>Gunakan &amp; jaga</b><span>Pengingat dikirim sehari sebelum tanggal kembali.</span></li>
      <li><b>Kembalikan</b><span>Barang diperiksa bersama Logistik, lalu KTM dikembalikan.</span></li>
    </ol>
    <h3>Barang yang bisa dipinjam</h3>
    <p class="small mut">Ketersediaan hari ini. Ketersediaan untuk tanggal lain diperiksa saat mengisi formulir.</p>
    ${D.katalog.length ? `<div class="barang-grid">${D.katalog.map(barangCard).join("")}</div>` : empty("Daftar barang belum tersedia. Hubungi Sekretariat untuk informasi peminjaman.")}
    <div class="row" style="margin-top:18px">${btn(formulir("link_form_pinjam", "pinjam.html"), "Ajukan peminjaman", "blue", false)}${tp ? btn(tp, "Template surat permohonan") : ""}${tn ? btn(tn, "Template surat pernyataan") : ""}</div>
    ${cad ? `<p class="small mut" style="margin-top:10px">Formulir tidak bisa dibuka? <a href="${esc(cad)}" target="_blank" rel="noopener">Pakai formulir cadangan</a>.</p>` : ""}
    <form id="cek-pinjam" class="cek" novalidate>
      <label for="kode-pinjam">Cek status peminjaman</label>
      <div class="row"><input id="kode-pinjam" name="kode-pinjam" placeholder="Contoh: PJM-2701-001" autocomplete="off" inputmode="text"><button class="btn blue" type="submit">Cek</button></div>
      <div id="hasil-pinjam" aria-live="polite"></div>
    </form>
  </section>`;
}
function cekPinjam(raw) {
  const out = $("#hasil-pinjam"); if (!out) return;
  const v = String(raw || "").trim().toUpperCase().replace(/\s+/g, "");
  if (!v) { out.innerHTML = `<p class="err">Masukkan kode peminjaman terlebih dahulu.</p>`; return; }
  const m = v.match(/^(?:PJM-?)?(\d{4})-?(\d{1,3})$/);
  if (!m) { out.innerHTML = `<p class="err">Format kode peminjaman seperti PJM-2701-001 (ada di email konfirmasi).</p>`; return; }
  const k = "PJM-" + m[1] + "-" + m[2].padStart(3, "0");
  const r = D.pinjam.find(x => String(x.kode).trim().toUpperCase() === k);
  if (!r) { out.innerHTML = `<p class="err">Kode ${esc(k)} belum ditemukan. Status baru muncul beberapa menit setelah pengajuan dikirim. Pastikan kode sesuai email yang Anda terima.</p>`; return; }
  const tp = pd(r.tanggal_pakai), tk = pd(r.tanggal_kembali);
  out.innerHTML = `<div class="hasil"><div class="meta"><span class="pill ${STJ[r.status] || ""}">${esc(r.status || "-")}</span> ${esc(r.kode)}</div>
    <p>${esc(r.keterangan || "")}</p>
    <div class="small mut">${tp ? "Tanggal pakai: " + esc(fd(tp)) + "<br>" : ""}${tk ? "Tanggal kembali: " + esc(fd(tk)) + "<br>" : ""}${r.diperbarui ? "Diperbarui: " + esc(r.diperbarui) : ""}</div></div>`;
}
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
const state = {kat: "", bid: "", st: "", per: "", cal: {}};
function frame() {
  $("#bnama").textContent = nb(S.nama_singkat || "GMKI Komisariat");
  $("#bnama2").textContent = nb(S.nama_singkat || "GMKI Komisariat");
  const pr = S.periode ? "Periode " + String(S.periode).replace("-", "–") : "";
  $("#perchip").innerHTML = pr ? `<span class="pk">Periode </span>${esc(pr.slice(8))}` : ""; $("#perchip").hidden = !pr; $("#side-per").textContent = pr;
  $("#bsub").textContent = S.cabang || "";
  const lg = logoSrc();
  $("#mark").innerHTML = `<img src="${esc(lg)}" alt="Logo" data-logo>`;
  $("#mark2").innerHTML = `<img src="${esc(lg)}" alt="" data-logo>`;
  const ig = String(S.instagram || "").replace(/^@/, "");
  $("#foot").innerHTML = `<div><b>${esc(S.nama_singkat || "")}</b><p>${esc(S.nama_lengkap || "")}</p><p class="motto">Ut Omnes Unum Sint</p></div>
    <div><b>Sekretariat</b><p>${esc(S.alamat || "")}</p><p>${esc(S.email || "")}${S.whatsapp ? "<br>WA " + esc(S.whatsapp) : ""}${ig ? `<br><a href="https://instagram.com/${esc(ig)}" target="_blank" rel="noopener">@${esc(ig)}</a>` : ""}</p></div>
    <div><b>Tautan</b><p><a href="https://gmki.or.id" target="_blank" rel="noopener">GMKI Pusat (gmki.or.id)</a><br><a href="#layanan">Layanan komisariat</a><br><a href="#dokumen">Dokumen organisasi</a></p>
    <p class="small">${demo ? "Data contoh" : "Isi diperbarui dari Google Sheets"}</p></div>`;
}
/* menu samping (laci di HP) dan menu bawah */
const TAB = [["beranda", "Beranda"], ["agenda", "Kalender"], ["proker", "Proker"], ["layanan", "Layanan"]];
function bukaMenu() { $("#side").classList.add("buka"); $("#scrim").hidden = false; $("#buka-menu").setAttribute("aria-expanded", "true"); document.body.classList.add("kunci"); const a = $("#nav a.on") || $("#nav a"); if (a) a.focus(); }
function tutupMenu() { $("#side").classList.remove("buka"); $("#scrim").hidden = true; $("#buka-menu").setAttribute("aria-expanded", "false"); document.body.classList.remove("kunci"); }
document.querySelectorAll("#nav a").forEach(a => a.insertAdjacentHTML("afterbegin", ic(a.getAttribute("href").slice(1))));
$("#buka-menu").innerHTML = ic("menu"); $("#tutup-menu").innerHTML = ic("tutup");
$("#tabbar").innerHTML = TAB.map(([h, t]) => `<a href="#${h}">${ic(h)}<span>${t}</span></a>`).join("") + `<button type="button" id="tab-menu" aria-controls="side">${ic("menu")}<span>Menu</span></button>`;
$("#buka-menu").addEventListener("click", bukaMenu);
$("#tab-menu").addEventListener("click", bukaMenu);
$("#tutup-menu").addEventListener("click", tutupMenu);
$("#scrim").addEventListener("click", tutupMenu);
document.addEventListener("keydown", e => { if (e.key === "Escape" && $("#side").classList.contains("buka")) { tutupMenu(); $("#tab-menu").focus(); } });

function render() {
  const hash = (location.hash || "#beranda").slice(1), i = hash.indexOf("/");
  const r = i < 0 ? hash : hash.slice(0, i);
  let sub = i < 0 ? "" : hash.slice(i + 1);
  try { sub = decodeURIComponent(sub); } catch (e) {}
  const page = V[r] ? r : "beranda";
  document.querySelectorAll("#nav a, #tabbar a").forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + page));
  const tm = $("#tab-menu"); if (tm) tm.classList.toggle("on", !TAB.some(t => t[0] === page));
  tutupMenu();
  $("#ttl").textContent = ($(`#nav a[href="#${page}"]`) || {}).textContent || "Beranda";
  hentikanSlide();
  $("#main").innerHTML = V[page](sub);
  frame();
  if (page === "beranda") mulaiSlide();
  document.title = (page === "beranda" ? "" : $(`#nav a[href="#${page}"]`).textContent + " · ") + (S.nama_singkat || "GMKI Komisariat");
}
$("#main").addEventListener("click", e => {
  const c = e.target.closest(".chip"); if (!c) return;
  if (c.dataset.kat !== undefined) state.kat = c.dataset.kat;
  if (c.dataset.bid !== undefined) state.bid = c.dataset.bid;
  if (c.dataset.st !== undefined) state.st = c.dataset.st;
  if (c.dataset.per !== undefined) { state.per = c.dataset.per; state.bid = ""; delete state.cal.proker; }
  if ((c.dataset.bid !== undefined || c.dataset.st !== undefined) && state.cal.proker) delete state.cal.proker;
  if (c.dataset.cal) return;
  render();
});
$("#main").addEventListener("click", e => {
  if (e.target.id !== "salin") return;
  const t = ($("#norek") || {}).textContent || "", m = $("#salin-msg");
  const ok = () => { if (m) m.textContent = "Nomor rekening tersalin."; };
  try { navigator.clipboard.writeText(t.replace(/\s/g, "")).then(ok, () => { if (m) m.textContent = "Tidak bisa menyalin otomatis. Tekan lama nomor rekening untuk menyalin."; }); }
  catch (err) { if (m) m.textContent = "Tidak bisa menyalin otomatis. Tekan lama nomor rekening untuk menyalin."; }
});
$("#main").addEventListener("click", e => {
  if (e.target.id === "ics") { unduhIcs(); return; }
  const b = e.target.closest("[data-cal]"); if (!b) return;
  const st = state.cal[b.dataset.cal]; if (!st) return;
  if (b.dataset.caltab) st.tab = b.dataset.caltab;
  if (b.dataset.calday) st.d = b.dataset.calday;
  if (b.dataset.calnav !== undefined) {
    const n = Number(b.dataset.calnav), m = pd(st.m), t = today();
    if (n === 0) { st.m = iso(new Date(t.getFullYear(), t.getMonth(), 1)); st.d = iso(t); }
    else { st.m = iso(new Date(m.getFullYear(), m.getMonth() + n, 1)); st.d = null; }
  }
  if (b.dataset.calwk !== undefined) { const n = Number(b.dataset.calwk); const d = n === 0 ? today() : addD(pd(st.d), 7 * n); st.d = iso(d); st.m = iso(new Date(d.getFullYear(), d.getMonth(), 1)); }
  const y = window.scrollY; render(); window.scrollTo(0, y);
});
$("#main").addEventListener("submit", e => {
  if (e.target.id === "cek-pinjam") { e.preventDefault(); cekPinjam($("#kode-pinjam").value); return; }
  if (e.target.id !== "cek") return; e.preventDefault(); cekStatus($("#kode").value);
});
$("#main").addEventListener("input", e => {
  const h = e.target.id === "kode" ? $("#hasil") : e.target.id === "kode-pinjam" ? $("#hasil-pinjam") : null;
  if (h && h.querySelector(".err")) h.innerHTML = "";
});

$("#main").addEventListener("click", e => {
  const h = e.target.closest(".laci-h");
  if (h) { const buka = h.getAttribute("aria-expanded") !== "true"; h.setAttribute("aria-expanded", String(buka)); h.nextElementSibling.hidden = !buka; return; }
  const l = e.target.closest(".lihat");
  if (l) { l.parentElement.querySelectorAll(".lbut[hidden]").forEach(x => { x.hidden = false; }); l.remove(); }
});
$("#main").addEventListener("error", e => {
  const t = e.target; if (t && t.tagName === "IMG" && t.closest(".bfoto")) t.parentNode.innerHTML = IKON_BARANG;
  if (t && t.tagName === "IMG" && t.closest(".lfoto")) t.remove();
}, true);
window.addEventListener("hashchange", () => { render(); window.scrollTo(0, 0); });
render();
load();
}
