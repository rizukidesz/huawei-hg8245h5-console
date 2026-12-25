# Konsol HG8245H5

Dashboard modern pengganti UI bawaan router Huawei HG8245H5, berupa userscript.
Berjalan di atas halaman router, memakai sesi login yang sama, tanpa server cloud.
IP router dideteksi otomatis dari halaman, jadi jalan di alamat router mana pun.

![Pratinjau](preview.png)

## Perangkat dan firmware

Dituning untuk keluarga **Huawei HG8245H5** (contoh firmware V5R019C00S105, 2018).
Yang spesifik ke firmware itu adalah **path halaman** yang dibaca dan ditulis, bukan
IP-nya. Di model atau firmware Huawei lain sebagian fitur mungkin kosong karena path
berbeda. Alamat IP sendiri bebas: dideteksi dari `location`.

## Cara kerja

Script tidak ditempel langsung lalu selesai. Dua mode:

1. **Standalone (paling mudah).** Pasang `konsol.user.js` di manajer userscript,
   buka halaman router, konsol tampil. Inti fitur (status, WiFi, DNS, DHCP, firewall,
   diagnosis, audit config) jalan tanpa server karena akses ke router bersifat
   same-origin.
2. **Bridge (opsional, untuk fitur ekstra).** Jalankan `jalan.cmd` di PC (butuh
   Node). Itu menyalakan server lokal `server.js` di port 18745 yang menjembatani
   **Telnet read-only** (WAP CLI) dan **speed test**, serta menyajikan konsol ke
   loader agar update otomatis tiap reload. Untuk HP, server disajikan ke LAN dan
   `loader-lan.user.js` dipakai dengan alamat LAN PC.

## Pasang

**Standalone:**
1. Pasang satu manajer userscript: Tampermonkey atau Violentmonkey
   (Chrome/Edge/Firefox), Greasemonkey atau FireMonkey (Firefox), atau Userscripts
   (Safari). Isi script sama untuk semuanya.
2. Pasang `konsol.user.js` (satu klik dari halaman rilis, atau salin isinya ke
   userscript baru).
3. Buka halaman router (misal `http://192.168.100.1`). Konsol tampil otomatis.

**Bridge (fitur Telnet, speed test, HP):**
1. Pasang `loader.user.js` sebagai ganti konsol langsung.
2. Dobel-klik `jalan.cmd` (butuh Node, sekali per nyala komputer). Biarkan
   jendelanya terbuka selama pakai.
3. Buka halaman router. Konsol tampil, selalu kode terbaru dari server lokal.

IP router di `@match` default ke `192.168.100.1` dan `192.168.18.1`. Kalau routermu
di alamat lain, tambahkan `@match` sendiri di manajer userscript. Server membaca
host router dari client dan hanya mengizinkan alamat privat.

## Fitur

Ringkasan status dan perangkat, WiFi per radio plus QR WiFi, diagnosis dengan speed
test dan timeline debug log, lanjut (MAC filter, DHCP statik, DMZ), jaringan (DNS,
port mapping, firewall, WLAN advanced, parental, DDNS, UPnP, ACL), sistem (WAN,
optik, VoIP, waktu, akun), audit keamanan, label perangkat, tema terang dan gelap,
command palette, riwayat sinyal optik, dan Lab config (dekripsi field dan config
terenkripsi, 100% lokal di browser).

## Keamanan dan disclaimer

- Kredensial dan data hanya mengalir antara browser, router, dan (bila dipakai)
  server lokal di PC sendiri. Tidak ada server cloud.
- Tool admin router. Pakai hanya pada perangkat milikmu sendiri. Salah konfigurasi
  bisa memutus internet atau mengunci router.
- Hasil dekripsi config memuat sandi dalam teks. Jangan dibagikan ke chat atau web.
- Lisensi MIT. Lihat `LICENSE`.

## Atribusi

Protokol dipetakan dari riset open-source. Daftar lengkap ada di dalam konsol
(Bantuan > Atribusi).
