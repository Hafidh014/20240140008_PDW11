import './App.css';

function App() {
  return (
    <div className="site">

      {/* NAVBAR */}
      <nav className="navbar">
        <div className="nav-logo">
          <div className="nav-logo-icon">🎓</div>
          <span>Universitas Nusantara</span>
        </div>
        <div className="nav-links">
          <a href="#">Beranda</a>
          <a href="#">Akademik</a>
          <a href="#">Fakultas</a>
          <a href="#">Mahasiswa</a>
          <a href="#">Berita</a>
        </div>
        <button className="nav-btn">Masuk Portal</button>
      </nav>

      {/* HERO */}
      <div className="hero">
        <div className="hero-badge">⭐ Akreditasi Unggul 2024</div>
        <h1>Wujudkan Masa Depan Bersama <span>Universitas Nusantara</span></h1>
        <p>Kampus terdepan dalam inovasi pendidikan, riset, dan pengabdian masyarakat untuk Indonesia yang lebih maju.</p>
        <div className="hero-btns">
          <button className="btn-primary">Daftar Sekarang →</button>
          <button className="btn-outline">Lihat Program Studi</button>
        </div>
      </div>

      {/* STATS */}
      <div className="stats">
        <div className="stat"><div className="stat-num">42+</div><div className="stat-label">Program Studi</div></div>
        <div className="stat"><div className="stat-num">18K</div><div className="stat-label">Mahasiswa Aktif</div></div>
        <div className="stat"><div className="stat-num">650+</div><div className="stat-label">Dosen & Staf</div></div>
        <div className="stat"><div className="stat-num">95%</div><div className="stat-label">Tingkat Kelulusan</div></div>
      </div>

      {/* FAKULTAS */}
      <div className="section">
        <h2 className="section-title">Fakultas & Program</h2>
        <p className="section-sub">Pilih bidang ilmu yang sesuai dengan minat dan bakatmu</p>
        <div className="cards">
          {[
            { icon: '💻', name: 'Teknik Informatika', desc: 'Pemrograman, AI, jaringan, dan rekayasa perangkat lunak' },
            { icon: '🏥', name: 'Kedokteran', desc: 'Ilmu medis, kesehatan masyarakat, dan klinik' },
            { icon: '📊', name: 'Ekonomi & Bisnis', desc: 'Manajemen, akuntansi, dan keuangan global' },
            { icon: '🎨', name: 'Desain & Seni', desc: 'DKV, arsitektur, desain interior, dan seni rupa' },
            { icon: '⚖️', name: 'Hukum', desc: 'Ilmu hukum, perdata, pidana, dan hukum bisnis' },
            { icon: '🔬', name: 'MIPA', desc: 'Matematika, fisika, kimia, dan biologi terapan' },
          ].map((f, i) => (
            <div className="card" key={i}>
              <div className="card-icon">{f.icon}</div>
              <h3>{f.name}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* BERITA */}
      <div className="section">
        <h2 className="section-title">Berita & Pengumuman</h2>
        <p className="section-sub">Informasi terkini seputar kampus</p>
        <div className="news">
          {[
            { tag: 'AKADEMIK', title: 'Jadwal Wisuda Semester Genap 2024/2025 Telah Dibuka', date: '5 Juni 2025', emoji: '🎓' },
            { tag: 'PRESTASI', title: 'Mahasiswa Raih Medali Emas Olimpiade Sains Nasional', date: '2 Juni 2025', emoji: '🏆' },
            { tag: 'PENERIMAAN', title: 'Pendaftaran Mahasiswa Baru Jalur Mandiri 2025 Dibuka', date: '28 Mei 2025', emoji: '📋' },
          ].map((n, i) => (
            <div className="news-card" key={i}>
              <div className="news-img">{n.emoji}</div>
              <div className="news-body">
                <div className="news-tag">{n.tag}</div>
                <div className="news-title">{n.title}</div>
                <div className="news-date">{n.date}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-logo">Universitas Nusantara</div>
        <p>Jl. Pendidikan No. 1, Jakarta · info@uninusantara.ac.id</p>
        <p>© 2025 Universitas Nusantara. Hak cipta dilindungi.</p>
      </footer>

    </div>
  );
}

export default App;