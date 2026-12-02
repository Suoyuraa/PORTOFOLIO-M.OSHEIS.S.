// ========================= NAVBAR =========================
// Menu di atas. `name` dan `cvUrl` datang dari lib/data.js
export default function Navbar({ name, cvUrl }) {
  return (
    <header className="nav">
      {/* 👉 Nama kamu di pojok kiri (dari data.profile.name) */}
      <a href="#atas" className="nav-logo">{name}</a>
      <nav className="nav-links" aria-label="Menu utama">
        <a href="#karya">Karya</a>
        <a href="#skill">Skill</a>
        <a href="#sertifikat">Sertifikat</a>
        <a href="#testimoni">Testimoni</a>
        <a href="#kontak">Kontak</a>
      </nav>
      {/* Tautan CV */}
      <a className="btn btn-small" href={cvUrl} target="_blank" rel="noreferrer">Lihat CV</a>
    </header>
  );
}