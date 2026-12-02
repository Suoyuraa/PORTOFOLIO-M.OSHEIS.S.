// ===================== KONTAK (CONTACT) + TAUTAN CV =====================
// 👉 Semua kontak dari lib/data.js -> profile. Yang kosong otomatis hilang.
export default function Contact({ profile }) {
  const { email, whatsapp, instagram, github, linkedin, cvUrl } = profile;
  const links = [
    email && { label: "Email", text: email, href: `mailto:${email}` },
    whatsapp && { label: "WhatsApp", text: `+${whatsapp}`, href: `https://wa.me/${whatsapp}` },
    instagram && { label: "Instagram", text: `@${instagram}`, href: `https://instagram.com/${instagram}` },
    github && { label: "GitHub", text: github, href: `https://github.com/${github}` },
    linkedin && { label: "LinkedIn", text: "Profil LinkedIn", href: linkedin },
  ].filter(Boolean);

  return (
    <section id="kontak" className="contact">
      <div className="contact-inner">
        <h2 className="contact-title">Punya proyek? Hubungi saya.</h2>
        <ul className="contact-list">
          {links.map((l) => (
            <li key={l.label}>
              <a href={l.href} target="_blank" rel="noreferrer">
                <span>{l.label}</span>
                <strong>{l.text}</strong>
              </a>
            </li>
          ))}
        </ul>
        {/* TAUTAN CV */}
        <a className="btn btn-light" href={cvUrl} target="_blank" rel="noreferrer">Lihat CV lengkap</a>
      </div>
    </section>
  );
}