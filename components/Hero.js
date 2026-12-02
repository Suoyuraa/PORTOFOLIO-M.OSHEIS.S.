// ===================== BAGIAN PERKENALAN (HERO) =====================
export default function Hero({ profile }) {
  const { name, role, tagline, bio, location, photo, cvUrl } = profile;
  return (
    <section id="atas" className="hero">
      <div className="hero-text">
        {/* 👉 NAMA KAMU (besar). Ubah di lib/data.js -> profile.name */}
        <h1 className="hero-name">{name}</h1>

        {/* 👉 PROFESI & KOTA */}
        <p className="hero-role">{role}, {location}</p>

        {/* 👉 KALIMAT PEMBUKA & PERKENALAN */}
        <p className="hero-tagline">{tagline}</p>
        <p className="hero-bio">{bio}</p>

        <div className="hero-actions">
          <a className="btn" href="#karya">Lihat karya</a>
          <a className="btn btn-ghost" href={cvUrl} target="_blank" rel="noreferrer">Unduh CV</a>
        </div>
      </div>

      {/* 👉 FOTO PROFIL: ubah di lib/data.js -> profile.photo (taruh file di folder /public).
          Lingkaran berwarna di belakang foto adalah dekorasi, warnanya ikut --accent di globals.css */}
      <div className="hero-photo">
        <span className="hero-circle" aria-hidden="true" />
        {photo ? (
          <img src={photo} alt={`Foto ${name}`} />
        ) : (
          <div className="photo-empty">Taruh fotomu di sini</div>
        )}
      </div>
    </section>
  );
}