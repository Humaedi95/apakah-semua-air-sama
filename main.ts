// Apakah Semua Air Sama?
// SPDX-License-Identifier: MIT
// Copyright (c) 2026 A HUMAEDI
//
// Program ini menulis SATU baris jawaban ke /output/entry.txt:
// apakah semua air sama, dan kenapa?
// Jawaban harus 1-140 karakter, satu baris, bukan whitespace saja.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ANSWER =
  "Tidak — semua air sama-sama H2O, cuma yang di botol pandai cari alasan buat dijual mahal.";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_LENGTH = 140;

// Hitung karakter per code point agar karakter non-ASCII (mis. "—")
// dihitung sebagai satu karakter, sesuai aturan gate 1-140 karakter.
function charCount(line: string): number {
  return [...line].length;
}

function validate(line: string): void {
  const length = charCount(line);
  if (length < 1 || length > MAX_LENGTH) {
    throw new Error(
      `Jawaban harus 1-${MAX_LENGTH} karakter, dapat ${length}.`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("Jawaban tidak boleh hanya whitespace.");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Jawaban harus satu baris (tanpa newline).");
  }
}

validate(ANSWER);
mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, ANSWER, "utf8");

// Verifikasi: baca kembali dan pastikan isinya persis sama.
const written = readFileSync(OUTPUT_PATH, "utf8");
if (written !== ANSWER) {
  throw new Error("Isi file yang ditulis tidak sama dengan jawaban.");
}
console.log(`Ditulis ${charCount(ANSWER)} karakter ke ${OUTPUT_PATH}`);
