# Gaya seragam

Satu berkas gaya (CSS) yang dipakai bersama oleh beberapa aplikasi web, supaya warna, tombol, kotak, pil, grafik, dan ikonnya sama.

## Cara memakai

```html
<link rel="stylesheet" href="https://cegahcemarb3-max.github.io/gaya-seragam/v1/gaya-seragam.css">
<script src="https://cegahcemarb3-max.github.io/gaya-seragam/v1/gaya-mode.js"></script>
```

- Semua nama diawali `gs-` atau `--gs-`, sehingga tidak bertabrakan dengan gaya milik aplikasi.
- Mode gelap aktif saat elemen `<html>` memiliki atribut `data-gs-mode="gelap"`. Atribut ini diatur oleh `gaya-mode.js`.
- Perubahan kecil dilakukan di folder `v1`. Perubahan besar ditempatkan di folder baru, misalnya `v2`.

## Wajib: tombol mode terang dan gelap

Setiap aplikasi yang memakai paket ini harus punya tombol ganti mode, di HP maupun desktop. Letakkan di kepala halaman, di sebelah tombol utama:

```html
<button class="gs-mode" type="button" data-gs-ganti-mode aria-label="Ganti mode terang atau gelap"></button>
```

- Ikon bulan tampil di mode terang, ikon matahari di mode gelap.
- Mode awal mengikuti setelan perangkat. Setelah tombol ditekan, pilihan pengguna diingat di browser itu.
- Kalau halaman lupa memasang tombolnya, `gaya-mode.js` memasang satu di pojok kanan bawah.
- Aplikasi lama yang memakai blok jembatan sudah punya skrip mode sendiri. Cukup tambahkan tombolnya.

## Kotak dan bulatan ikon (sejak 1.8)

- Kotak memakai bingkai abu muda dengan isi putih bergaris tipis: `--gs-kotak` dan `--gs-kotak-tepi`, atau kelas `gs-kotak`. Judul di dalamnya memakai `gs-judul`.
- Kotak angka kecil tanpa bingkai: `--gs-polos` dan `--gs-polos-tepi`, atau kelas `gs-polos`.
- Bulatan ikon: `--gs-cakram-WARNA`, `--gs-cakram-WARNA-tepi`, `--gs-cakram-WARNA-ikon`, atau kelas `gs-cakram gs-cakram-WARNA`. Warnanya biru, hijau, abu, ungu, kuning, persik, dan ceri.

Versi berkas saat ini: 1.8.
