// ===================== TESTIMONI =====================
// 👉 Data dari lib/data.js -> testimonials
export default function Testimonials({ items }) {
  return (
    <section id="testimoni" className="section">
      <h2 className="section-title">Kata mereka</h2>
      <div className="quote-grid">
        {items.map((t) => (
          <figure key={t.id} className="quote">
            {/* 👉 ISI TESTIMONI */}
            <blockquote>{t.text}</blockquote>
            <figcaption>
              {/* 👉 FOTO ORANG (opsional); kalau kosong dipakai huruf pertama nama */}
              {t.photo ? <img src={t.photo} alt={t.name} /> : <span className="avatar">{t.name.slice(0, 1)}</span>}
              <div>
                <strong>{t.name}</strong>
                <span>{t.role}</span>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}