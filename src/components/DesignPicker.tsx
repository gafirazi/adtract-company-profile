"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

export type Pick = {
  x: "X1" | "X2";
  p: "P1" | "P2" | "P3" | "P4" | "P5" | "P6" | "P7" | "P8";
  h: "H1" | "H2" | "H3" | "H4" | "H5";
  r: "R1" | "R2" | "R3" | "R4";
  b: "B1" | "B2";
  t: "T1" | "T0";
  f: "F1" | "F2";
  s: "S1" | "S2" | "S3" | "S4";
  k: "K0" | "K1" | "K2" | "K3" | "K4";
};

export const DEFAULT_PICK: Pick = { x: "X2", p: "P5", h: "H5", r: "R1", b: "B1", t: "T0", f: "F1", s: "S3", k: "K0" };

const FIELDS: { key: keyof Pick; label: string; options: [string, string][] }[] = [
  {
    key: "x",
    label: "Hero",
    options: [
      ["X1", "X1 Panel hijau Rp0"],
      ["X2", "X2 Dinding halaman 3D"],
    ],
  },
  {
    key: "p",
    label: "Problem",
    options: [
      ["P1", "P1 Nota toggle"],
      ["P2", "P2 Grafik biaya 24 bulan"],
      ["P3", "P3 Kalimat dicoret"],
      ["P4", "P4 Dua usaha"],
      ["P5", "P5 Layar terbelah"],
      ["P6", "P6 Tumpukan tagihan"],
      ["P7", "P7 Dua batang"],
      ["P8", "P8 Angka raksasa"],
    ],
  },
  {
    key: "h",
    label: "Cara kerja",
    options: [
      ["H1", "H1 Chat WhatsApp"],
      ["H2", "H2 Baris besar"],
      ["H3", "H3 Stepper"],
      ["H4", "H4 Garis waktu"],
      ["H5", "H5 Layar menempel + garis"],
    ],
  },
  {
    key: "r",
    label: "Paket",
    options: [
      ["R1", "R1 Kartu"],
      ["R2", "R2 Baris buka-tutup"],
      ["R3", "R3 Pemilih + kartu"],
      ["R4", "R4 Tabel perbandingan"],
    ],
  },
  {
    key: "b",
    label: "Termasuk di semua paket",
    options: [
      ["B1", "B1 Bento grid"],
      ["B2", "B2 Daftar"],
    ],
  },
  {
    key: "t",
    label: "Yang di luar paket",
    options: [
      ["T1", "T1 Tampilkan"],
      ["T0", "Sembunyikan"],
    ],
  },
  {
    key: "s",
    label: "Bagian 'Pelangganmu mencari'",
    options: [
      ["S1", "S1 Dua kolom"],
      ["S2", "S2 Panggung penuh"],
      ["S3", "S3 Aplikasi peta tepi ke tepi (sekarang)"],
      ["S4", "S4 Malam di kota"],
    ],
  },
  {
    key: "k",
    label: "Badge hero",
    options: [
      ["K0", "K0 Pil abu-abu (sekarang)"],
      ["K1", "K1 Garis oranye di kiri"],
      ["K2", "K2 Tag bergaris"],
      ["K3", "K3 Satu kalimat"],
      ["K4", "K4 Harga dicoret"],
    ],
  },
  {
    key: "f",
    label: "FAQ",
    options: [
      ["F1", "F1 Akordeon + tab"],
      ["F2", "F2 Semua terbuka"],
    ],
  },
];

export default function DesignPicker({ pick, onChange }: { pick: Pick; onChange: (p: Pick) => void }) {
  const [open, setOpen] = useState(true);
  const [copied, setCopied] = useState(false);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-[60] w-[min(280px,calc(100vw-2rem))] rounded-2xl border border-white/20 bg-[#111]/95 text-white shadow-2xl backdrop-blur">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between px-4 py-3 text-sm font-medium"
      >
        Pilih desain seksi
        <ChevronDown className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden />
      </button>

      {open && (
        <div className="flex flex-col gap-3 px-4 pb-4">
          {FIELDS.map((f) => (
            <label key={f.key} className="flex flex-col gap-1 text-xs text-[#b5b5b5]">
              {f.label}
              <select
                value={pick[f.key]}
                onChange={(e) => onChange({ ...pick, [f.key]: e.target.value } as Pick)}
                className="rounded-lg border border-white/20 bg-[#1a1a1a] px-3 py-2 text-sm text-white"
              >
                {f.options.map(([v, l]) => (
                  <option key={v} value={v}>
                    {l}
                  </option>
                ))}
              </select>
            </label>
          ))}
          <div className="flex gap-2 pt-1">
            <button
              type="button"
              onClick={() => onChange(DEFAULT_PICK)}
              className="flex-1 rounded-lg border border-white/20 px-3 py-2 text-sm hover:border-brand-neon"
            >
              Reset
            </button>
            <button
              type="button"
              onClick={copyLink}
              className="flex-1 rounded-lg bg-brand-neon px-3 py-2 text-sm font-medium text-black hover:bg-[#92eb29]"
            >
              {copied ? "Tersalin" : "Salin tautan"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
