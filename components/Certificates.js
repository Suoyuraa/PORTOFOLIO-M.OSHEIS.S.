// ===================== SERTIFIKAT =====================
// 👉 Data dari lib/data.js -> certificates
export default function Certificates({ items }) {
  return (
    <section id="sertifikat" className="section">
      <h2 className="section-title">Sertifikat</h2>
      <div className="cert-row">
        {items.map((c, i) => (
          <article key={c.id} className="card cert" style={{ "--tilt": i % 2 ? "1deg" : "-1deg" }}>
            {/* 👉 GAMBAR SERTIFIKAT: lib/data.js -> certificates[].image */}
            <div className="cert-img">
              {c.image ? <img src={c.image} alt={c.title} /> : <span className="hand">foto sertifikat</span>}
            </div>
            <h3>{c.title}</h3>
            {/* 👉 PENERBIT & TAHUN */}
            <p>{c.issuer}, {c.year}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
