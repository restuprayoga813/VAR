# VAR Merpati Balap

Isi folder ini:
- index.html : aplikasinya (satu file, semua fitur di dalamnya)
- manifest.webmanifest, sw.js, icons/ : bagian PWA (bisa dipasang dan jalan offline)
- main.js, package.json, build/ : bagian desktop (Electron)

## 1. Pakai langsung
Buka index.html dengan Chrome atau Edge. Tanpa internet font diganti font bawaan sistem; fungsi tetap sama.

## 2. PWA (HP dan laptop)
1. Unggah isi folder ini ke hosting statis berHTTPS. Paling mudah: buka app.netlify.com/drop, seret folder ini.
   (Alternatif: GitHub Pages, Cloudflare Pages, Vercel.)
2. Buka alamat yang diberikan.
   - Chrome/Edge (Windows, Android): menu > Pasang aplikasi.
   - iPhone Safari: Bagikan > Tambahkan ke Layar Utama.
3. Setelah dibuka sekali, aplikasi jalan tanpa internet.

## 3. Software desktop (Windows / Mac / Linux)
1. Pasang Node.js LTS dari nodejs.org.
2. Di folder ini jalankan:
   npm install
   npm start            (uji coba)
   npm run dist:win     (hasil: folder dist/ berisi installer .exe dan versi portable)
   npm run dist:mac     (jalankan di Mac, hasil .dmg)
Build Windows paling lancar dijalankan di Windows, dan Mac di Mac.

## 4. Android (.apk)
Setelah PWA di-host (langkah 2), buka pwabuilder.com, masukkan alamatnya, pilih Android, lalu unduh paketnya.

## Layar penonton (monitor kedua)
Klik "Layar penonton" (atau tekan V). Jendela bersih berisi video dan garis anotasi saja akan terbuka.
- Versi .exe: otomatis muncul layar penuh di monitor kedua.
- Versi browser/PWA: seret jendelanya ke monitor kedua, lalu tekan F atau klik dua kali untuk layar penuh.
Atur isinya (semua sudut, A saja, B saja) dengan pilihan di sebelahnya. Tombol "Tampilkan urutan" (R) memunculkan
urutan sentuh matras di layar penonton saat kamu siap mengumumkan hasil.
Pengaturan Windows: Display > Extend these displays.
