"use client";
import { useEffect, useState, useCallback } from "react";
import { defaultData } from "./data";

const KEY = "portfolio-data-v1";

// ---------------------------------------------------------------
// Hook ini membaca data dari lib/data.js, lalu menimpanya dengan
// data hasil edit di halaman /admin (disimpan di localStorage browser).
//
// 👉 NANTI SAAT PAKAI Express.js:
//    ganti isi `useEffect` (load) dengan fetch("http://localhost:4000/api/portfolio")
//    dan ganti `save` dengan fetch(..., { method: "PUT", body: JSON.stringify(data) })
// ---------------------------------------------------------------
export function usePortfolio() {
  const [data, setData] = useState(defaultData);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setData({ ...defaultData, ...JSON.parse(raw) });
    } catch (e) {
      console.warn("Gagal membaca data tersimpan", e);
    }
    setReady(true);
  }, []);

  const save = useCallback((next) => {
    setData(next);
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch (e) {
      alert("Penyimpanan penuh. Pakai gambar yang lebih kecil, atau simpan gambar di folder /public.");
    }
  }, []);

  const reset = useCallback(() => {
    localStorage.removeItem(KEY);
    setData(defaultData);
  }, []);

  return { data, save, reset, ready };
}
