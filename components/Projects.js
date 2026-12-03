
"use client";

import { useEffect, useState } from "react";

export default function Projects({ items }) {
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    if (!selectedImage) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setSelectedImage(null);
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedImage]);

  return (
    <>
      <section id="karya" className="section">
        <h2 className="section-title">Karya pilihan</h2>

        <div className="project-grid">
          {items.map((p) => (
            <article key={p.id} className="project">
              <div
                className="project-img"
                onClick={() => p.image && setSelectedImage(p.image)}
                role={p.image ? "button" : undefined}
                tabIndex={p.image ? 0 : undefined}
                onKeyDown={(e) => {
                  if (p.image && (e.key === "Enter" || e.key === " ")) {
                    e.preventDefault();
                    setSelectedImage(p.image);
                  }
                }}
                style={{ cursor: p.image ? "zoom-in" : "default" }}
              >
                {p.image ? (
                  <img src={p.image} alt={p.title} />
                ) : (
                  <span>Gambar project</span>
                )}
              </div>

              <h3>{p.title}</h3>
              <p>{p.desc}</p>
              <p className="project-tags">{p.tags.join(", ")}</p>

              {p.link && (
                <a
                  className="text-link"
                  href={p.link}
                  target="_blank"
                  rel="noreferrer"
                >
                  Buka project
                </a>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* IMAGE PREVIEW */}
      {selectedImage && (
        <div
          className="image-lightbox"
          onClick={() => setSelectedImage(null)}
          role="presentation"
        >
          <button
            className="lightbox-close"
            onClick={() => setSelectedImage(null)}
            aria-label="Tutup gambar"
          >
            ×
          </button>

          <img
            src={selectedImage}
            alt="Preview project"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
}
