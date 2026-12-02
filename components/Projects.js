// ===================== KARYA / PROJECT (PORTOFOLIO) =====================
// Isi kartu diambil dari lib/data.js -> projects
export default function Projects({ items }) {
  return (
    <section id="karya" className="section">
      <h2 className="section-title">Karya pilihan</h2>
      <div className="project-grid">
        {items.map((p) => (
          <article key={p.id} className="project">
            {/* 👉 GAMBAR PROJECT: lib/data.js -> projects[].image */}
            <div className="project-img">
              {p.image ? <img src={p.image} alt={p.title} /> : <span>Gambar project</span>}
            </div>
            {/* 👉 JUDUL, DESKRIPSI, TEKNOLOGI */}
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
            <p className="project-tags">{p.tags.join(", ")}</p>
            {/* 👉 LINK DEMO / REPO (hilang otomatis kalau kosong) */}
            {p.link && <a className="text-link" href={p.link} target="_blank" rel="noreferrer">Buka project</a>}
          </article>
        ))}
      </div>
    </section>
  );
}