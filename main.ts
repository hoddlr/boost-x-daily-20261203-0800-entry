// Entri make.fun: boost-x-daily-20261203-0800 (Node 22, pustaka standar saja).
//
// Tugas program ini satu saja: menyalin POSTS.json dari root repositori ke
// direktori keluaran. Tidak ada jaringan, tidak ada jam, tidak ada berkas di
// luar repositori yang dibaca. Daftar post itu sendiri yang dinilai —
// program ini hanya memindahkannya supaya grader bisa membacanya dari
// /output — jadi salinannya harus byte demi byte sama dengan aslinya.
//
// Dua variabel lingkungan yang dipakai grader:
//   MAKEFUN_BOT_DIR     — root repositori (di luar grader: direktori kerja)
//   MAKEFUN_OUTPUT_DIR  — direktori keluaran (di luar grader: ./out)
// Bila keduanya tidak disetel, dipakai /bot dan /output seperti di grader.
//
// Cara jalan lokal:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const SOURCE = join(BOT_DIR, 'POSTS.json');
const TARGET = join(OUTPUT_DIR, 'POSTS.json');

// Baca daftar post apa adanya (sebagai byte), lalu periksa bentuknya sebelum
// menyalin: berkas yang hilang atau bukan JSON yang sah harus menggagalkan
// program dengan keras, bukan menghasilkan keluaran setengah jadi.
const raw = readFileSync(SOURCE, 'utf8');
const parsed = JSON.parse(raw) as unknown;

if (
  typeof parsed !== 'object' ||
  parsed === null ||
  !Array.isArray((parsed as { posts?: unknown }).posts)
) {
  throw new Error('POSTS.json harus berbentuk {"posts": [...]}');
}

// Tiap butir daftar harus berupa alamat teks; butir yang bukan teks berarti
// daftarnya rusak, jadi gagalkan juga di sini sebelum ada yang tersalin.
const posts = (parsed as { posts: unknown[] }).posts;
for (const item of posts) {
  if (typeof item !== 'string' || item.length === 0) {
    throw new Error('tiap alamat di POSTS.json harus berupa teks tak kosong');
  }
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(TARGET, raw);
