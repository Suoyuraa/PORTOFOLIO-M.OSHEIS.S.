// ===================== FOOTER =====================
export default function Footer({ profile }) {
  return (
    <footer className="footer">
      {/* 👉 Nama otomatis dari data.profile.name, tahun otomatis */}
      <p>© {new Date().getFullYear()} {profile.name}</p>
      {/* Link ke admin (hapus baris ini kalau tidak mau terlihat pengunjung) */}
      <a href="/admin">Admin</a>
    </footer>
  );
}