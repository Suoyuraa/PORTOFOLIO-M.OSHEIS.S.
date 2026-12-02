// =====================================================================
//  FILE INI = SATU-SATUNYA TEMPAT YANG PERLU KAMU EDIT UNTUK ISI WEBSITE
//  Semua teks & gambar di web diambil dari sini.
//  Nanti isi ini juga bisa diubah lewat halaman /admin (disimpan di browser).
// =====================================================================

export const defaultData = {
  // ------------------------- PROFIL -------------------------
  profile: {
    // 👉 GANTI: nama kamu (tampil di navbar, hero, footer)
    name: "Nama Kamu",

    // 👉 GANTI: profesi / peran kamu (tampil di hero)
    role: "Web Developer & Designer",

    // 👉 GANTI: kalimat pembuka di hero (maks 1-2 kalimat)
    tagline: "Saya membuat website yang rapi, cepat, dan enak dilihat.",

    // 👉 GANTI: paragraf perkenalan singkat
    bio: "Halo! Saya developer dari Makassar yang suka mengubah ide jadi tampilan yang nyata. Tulis ceritamu di sini.",

    // 👉 GANTI: kota kamu
    location: "Makassar, Indonesia",

    // 👉 FOTO PROFIL: taruh file foto di folder /public lalu tulis namanya di sini
    //    contoh: simpan "foto-saya.jpg" di /public  ->  photo: "/foto-saya.jpg"
    //    (kosongkan "" untuk memakai kotak placeholder)
    photo: "",

    // 👉 TAUTAN CV: taruh file PDF di /public lalu tulis namanya (contoh "/cv-saya.pdf")
    //    atau isi dengan link Google Drive
    cvUrl: "/cv-saya.pdf",

    // 👉 KONTAK: isi yang kamu punya, yang kosong ("") otomatis disembunyikan
    email: "emailkamu@gmail.com",
    whatsapp: "6281234567890", // format internasional tanpa + dan tanpa spasi (62...)
    instagram: "usernamekamu", // tanpa @
    github: "usernamekamu",
    linkedin: "", // contoh: "https://linkedin.com/in/namakamu"
  },

  // ------------------------- KARYA / PROJECT -------------------------
  // 👉 Tambah / hapus / ubah blok { ... } sesuka kamu
  projects: [
    {
      id: "p1",
      title: "Judul Project 1",
      desc: "Jelaskan project ini dalam 1-2 kalimat: apa masalahnya dan apa yang kamu bangun.",
      tags: ["Next.js", "CSS"], // 👉 teknologi yang dipakai
      image: "", // 👉 GAMBAR PROJECT: "/project-1.png" (simpan di /public) atau URL gambar
      link: "https://github.com/usernamekamu/project-1", // 👉 link demo / repo
    },
    {
      id: "p2",
      title: "Judul Project 2",
      desc: "Deskripsi singkat project kedua.",
      tags: ["React", "Express.js"],
      image: "",
      link: "",
    },
    {
      id: "p3",
      title: "Judul Project 3",
      desc: "Deskripsi singkat project ketiga.",
      tags: ["UI Design", "Figma"],
      image: "",
      link: "",
    },
  ],

  // ------------------------- SERTIFIKAT -------------------------
  certificates: [
    {
      id: "c1",
      title: "Nama Sertifikat",
      issuer: "Penerbit (mis. Dicoding)", // 👉 siapa yang menerbitkan
      year: "2025",
      image: "", // 👉 GAMBAR SERTIFIKAT: "/sertifikat-1.jpg" atau URL
    },
    {
      id: "c2",
      title: "Sertifikat Kedua",
      issuer: "Penerbit",
      year: "2024",
      image: "",
    },
  ],

  // ------------------------- DAFTAR KETERAMPILAN -------------------------
  // 👉 Cukup tulis nama skill-nya saja
  skills: [
    "HTML", "CSS", "JavaScript", "React", "Next.js",
    "Express.js", "Node.js", "Git", "Figma", "MySQL",
  ],

  // ------------------------- TESTIMONI -------------------------
  testimonials: [
    {
      id: "t1",
      name: "Nama Pemberi Testimoni",
      role: "Dosen / Klien / Teman Tim",
      text: "Tulis kutipan testimoni yang kamu terima di sini.",
      photo: "", // 👉 FOTO ORANG: "/orang-1.jpg" atau URL (boleh kosong)
    },
    {
      id: "t2",
      name: "Testimoni Kedua",
      role: "Jabatan",
      text: "Kutipan kedua.",
      photo: "",
    },
  ],
};
