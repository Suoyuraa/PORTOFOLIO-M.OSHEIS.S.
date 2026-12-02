// ===================== DAFTAR KETERAMPILAN (SKILLS) =====================
// 👉 Daftar skill dari lib/data.js -> skills
export default function Skills({ items }) {
  return (
    <section id="skill" className="section">
      <h2 className="section-title">Keterampilan</h2>
      <ul className="skill-list">
        {items.map((s) => <li key={s}>{s}</li>)}
      </ul>
    </section>
  );
}