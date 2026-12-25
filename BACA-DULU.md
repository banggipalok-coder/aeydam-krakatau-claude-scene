# Krakatau 1883 — stickman 2D di dunia 3D (three.js)

1080x1920, 30 fps, 2040 frame = 68 detik (VO 65,97 dtk + ekor 2 dtk supaya spanduk FOLLOW terbaca).

## Jalankan
- Pratinjau di browser: `python3 -m http.server` dari folder `web/`, buka alamatnya. Atau `node buat-satu-file.mjs` lalu klik dua kali `krakatau-satu-file.html`.
- Render: `npm install`, `export CHROME=/usr/bin/google-chrome`, `node render.mjs frames 0-2039`, `bash gabung.sh`.
- GitHub Actions: jalankan workflow `render-krakatau` (20 pekerjaan paralel x 102 frame, lalu digabung).
- Still: `VW=540 node render.mjs uji 612,712,735,1215,1262,1308`. Tambah `CEPAT=1` untuk draf. `RESUME=1` melanjutkan render terputus.
- Uji tanpa render: `node periksa.mjs`.
- Musik/SFX sendiri: `SUARA=mix.wav bash gabung.sh`.

## Isi `web/`
| Berkas | Isi |
|---|---|
| main.js | merakit scene, suasana (cerah, abu, senja merah, malam) |
| animasi.js | pose, ekspresi, letusan, laut, kapal: semua fungsi waktu VO |
| kamera.js | 27 shot + guncangan |
| letusan.js | pulau 3 puncak & runtuhnya, awan letusan volumetrik, gelombang kejut, bom lava, tsunami, Anak Krakatau |
| dunia.js | pantai, laut (bisa surut), pohon, rumput |
| kapal.js | kapal uap roda lambung, perahu cadik |
| properti.js, peta.js | bola dunia, kota Anyer, mercusuar, gedung pembanding, lentera, London, spanduk |
| karakter.js | tokoh: hero, polisi, pelaut, warga (+ tokoh video lama) |
| langit, bahan, tekstur, efek, pasca, util | sama seperti Borobudur & Komodo, dengan tambahan senja/abu |

## Yang paling sering diubah
- Waktu ledakan: `LEDAK` dan `BESAR` di animasi.js. Besarnya: `tinggi`, `batang`, `payung`, `api` pada `L.awan`.
- Tsunami: `L.ombak` (`z` posisi, `tinggi` meter, `gulung` 0..1).
- Suasana: `W.gelap`, `W.merah` 0..1.

## Pustaka & aset
three.js r160 (sudah disertakan), font Anton, dua foto tekstur (`mossy_rock`, `leafy_grass`) yang sama dengan video sebelumnya. Tidak ada pustaka baru.

## Catatan isi
Peta bola dunia disederhanakan dengan tangan. Bentuk pulau, kapal, kota, dan jarak pandang adalah gambaran, bukan rekonstruksi berskala.
