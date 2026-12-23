# Foodina V17 — Developer Edition

Master desain: V17. Edisi ini merapikan source code, bukan mendesain ulang.

## Menjalankan website
1. Ekstrak ZIP dan buka folder `foodina-v17-developer` di VS Code.
2. Buka `index.html`, lalu klik Go Live (Live Server).
3. Simpan perubahan dengan Ctrl+S.

## Lokasi editing
| File | Fungsi |
|---|---|
| index.html | Homepage, headline, section promosi dan profil |
| gerobak.html | Paket usaha gerobak |
| dimsum.html | Halaman belanja |
| products.html | Halaman produk |
| about.html | Profil perusahaan |
| services.html | Layanan |
| contact.html | Kontak |
| checkout.html | Keranjang dan ringkasan pesanan |
| style.css | Warna, layout, ornamen, responsivitas dan animasi |
| app.js | Data produk, harga demo, keranjang, pencarian, WhatsApp |
| assets/ | Logo, gambar produk dan ilustrasi |

Cari `sales-headline` di index.html untuk mengedit headline. Cari `:root` di style.css untuk warna dasar; aturan warna khusus homepage berada lebih bawah. Cari `products` di app.js untuk nama, deskripsi dan harga demo. Isi `FOODINA_WHATSAPP` dengan nomor resmi (format 62 tanpa +). Checkout masih simulasi.

Jangan menghapus class, id atau atribut data-wa tanpa menyesuaikan CSS/JS. Template HTML di dalam JavaScript sengaja mempertahankan spasi asli. Simpan master ZIP V17 terpisah.
