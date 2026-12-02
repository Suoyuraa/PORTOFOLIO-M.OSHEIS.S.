"use client";
import { useState } from "react";
import { usePortfolio } from "@/lib/usePortfolio";

// =====================================================================
//  HALAMAN ADMIN  ->  buka di  http://localhost:3000/admin
//  Di sini kamu bisa edit profil, karya, sertifikat, skill, testimoni.
//  Data disimpan di browser (localStorage), jadi belum ada database.
//
//  👉 GANTI PASSWORD di bawah ini.
//  ⚠️ Password ini hanya pengaman sementara (terlihat di kode browser).
//     Saat sudah pakai Express.js, pindahkan login ke server (JWT/session).
// =====================================================================
const ADMIN_PASSWORD = "admin123";

// Daftar kolom untuk tiap bagian. type: text | textarea | image | list
const SCHEMAS = {
  profile: [
    { key: "name", label: "Nama", type: "text" },
    { key: "role", label: "Profesi", type: "text" },
    { key: "tagline", label: "Kalimat pembuka", type: "textarea" },
    { key: "bio", label: "Perkenalan singkat", type: "textarea" },
    { key: "location", label: "Kota", type: "text" },
    { key: "photo", label: "Foto profil", type: "image" }, // 👉 INPUT GAMBAR FOTO PROFIL
    { key: "cvUrl", label: "Link CV (PDF atau Google Drive)", type: "text" },
    { key: "email", label: "Email", type: "text" },
    { key: "whatsapp", label: "WhatsApp (62812...)", type: "text" },
    { key: "instagram", label: "Instagram (tanpa @)", type: "text" },
    { key: "github", label: "GitHub (username)", type: "text" },
    { key: "linkedin", label: "LinkedIn (link penuh)", type: "text" },
  ],
  projects: [
    { key: "title", label: "Judul", type: "text" },
    { key: "desc", label: "Deskripsi", type: "textarea" },
    { key: "tags", label: "Teknologi (pisahkan dengan koma)", type: "list" },
    { key: "image", label: "Gambar project", type: "image" }, // 👉 INPUT GAMBAR PROJECT
    { key: "link", label: "Link demo / repo", type: "text" },
  ],
  certificates: [
    { key: "title", label: "Nama sertifikat", type: "text" },
    { key: "issuer", label: "Penerbit", type: "text" },
    { key: "year", label: "Tahun", type: "text" },
    { key: "image", label: "Foto sertifikat", type: "image" }, // 👉 INPUT GAMBAR SERTIFIKAT
  ],
  testimonials: [
    { key: "name", label: "Nama", type: "text" },
    { key: "role", label: "Jabatan / hubungan", type: "text" },
    { key: "text", label: "Isi testimoni", type: "textarea" },
    { key: "photo", label: "Foto (opsional)", type: "image" }, // 👉 INPUT GAMBAR FOTO PEMBERI TESTIMONI
  ],
};

// Mengecilkan gambar sebelum disimpan supaya localStorage tidak cepat penuh
function readImage(file, cb) {
  const reader = new FileReader();
  reader.onload = () => {
    const img = new Image();
    img.onload = () => {
      const max = 900;
      const scale = Math.min(1, max / Math.max(img.width, img.height));
      const c = document.createElement("canvas");
      c.width = img.width * scale;
      c.height = img.height * scale;
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      cb(c.toDataURL("image/jpeg", 0.8));
    };
    img.src = reader.result;
  };
  reader.readAsDataURL(file);
}

function Field({ f, value, onChange }) {
  if (f.type === "textarea")
    return <textarea rows={3} value={value || ""} onChange={(e) => onChange(e.target.value)} />;
  if (f.type === "list")
    return (
      <input
        value={(value || []).join(", ")}
        onChange={(e) => onChange(e.target.value.split(",").map((s) => s.trim()).filter(Boolean))}
      />
    );
  if (f.type === "image")
    return (
      <div className="img-field">
        {value && <img src={value} alt="" />}
        {/* 👉 TOMBOL PILIH GAMBAR dari komputer kamu */}
        <input type="file" accept="image/*" onChange={(e) => e.target.files[0] && readImage(e.target.files[0], onChange)} />
        <input placeholder="atau tempel link / nama file di /public (mis. /foto.jpg)" value={value?.startsWith("data:") ? "" : value || ""} onChange={(e) => onChange(e.target.value)} />
      </div>
    );
  return <input value={value || ""} onChange={(e) => onChange(e.target.value)} />;
}

function FieldsForm({ schema, item, onChange }) {
  return schema.map((f) => (
    <label key={f.key} className="adm-field">
      <span>{f.label}</span>
      <Field f={f} value={item[f.key]} onChange={(v) => onChange({ ...item, [f.key]: v })} />
    </label>
  ));
}

export default function Admin() {
  const { data, save, reset, ready } = usePortfolio();
  const [ok, setOk] = useState(false);
  const [pw, setPw] = useState("");
  const [tab, setTab] = useState("profile");

  if (!ready) return null;

  if (!ok)
    return (
      <div className="adm-login">
        <h1>Masuk admin</h1>
        <input type="password" placeholder="Password" value={pw} onChange={(e) => setPw(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && (pw === ADMIN_PASSWORD ? setOk(true) : alert("Password salah"))} />
        <button className="btn" onClick={() => (pw === ADMIN_PASSWORD ? setOk(true) : alert("Password salah"))}>Masuk</button>
      </div>
    );

  const tabs = [
    ["profile", "Profil"], ["projects", "Karya"], ["certificates", "Sertifikat"],
    ["skills", "Skill"], ["testimonials", "Testimoni"],
  ];

  // --- helper untuk bagian berbentuk daftar (karya, sertifikat, testimoni)
  const list = data[tab];
  const setList = (next) => save({ ...data, [tab]: next });
  const addItem = () => {
    const blank = { id: "n" + Date.now() };
    SCHEMAS[tab].forEach((f) => (blank[f.key] = f.type === "list" ? [] : ""));
    setList([...list, blank]);
  };

  return (
    <div className="adm">
      <header className="adm-head">
        <h1>Admin portofolio</h1>
        <div>
          <a className="btn btn-small btn-ghost" href="/">Lihat website</a>{" "}
          <button className="btn btn-small btn-ghost" onClick={() => confirm("Kembalikan semua isi ke data awal di lib/data.js?") && reset()}>Reset</button>
        </div>
      </header>

      <nav className="adm-tabs">
        {tabs.map(([k, l]) => (
          <button key={k} className={tab === k ? "on" : ""} onClick={() => setTab(k)}>{l}</button>
        ))}
      </nav>

      <p className="adm-note">Perubahan tersimpan otomatis dan langsung terlihat di website.</p>

      {tab === "profile" && (
        <div className="adm-card">
          <FieldsForm schema={SCHEMAS.profile} item={data.profile} onChange={(v) => save({ ...data, profile: v })} />
        </div>
      )}

      {tab === "skills" && (
        <div className="adm-card">
          <label className="adm-field">
            <span>Daftar skill (pisahkan dengan koma)</span>
            <textarea rows={4} value={data.skills.join(", ")}
              onChange={(e) => save({ ...data, skills: e.target.value.split(",").map((s) => s.trim()).filter(Boolean) })} />
          </label>
        </div>
      )}

      {["projects", "certificates", "testimonials"].includes(tab) && (
        <>
          {list.map((item, i) => (
            <div key={item.id} className="adm-card">
              <FieldsForm schema={SCHEMAS[tab]} item={item} onChange={(v) => setList(list.map((x, j) => (j === i ? v : x)))} />
              <button className="btn btn-small btn-danger" onClick={() => confirm("Hapus item ini?") && setList(list.filter((_, j) => j !== i))}>Hapus</button>
            </div>
          ))}
          <button className="btn" onClick={addItem}>Tambah baru</button>
        </>
      )}
    </div>
  );
}
