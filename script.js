// ============================================================
// script.js — Logika Perhitungan Faktorial (Iteratif)
// Setiap baris memiliki komentar penjelasan proses perkalian
// ============================================================

// Fungsi utama yang dipanggil saat tombol "HITUNG" diklik
function hitungFaktorial() {
  // Ambil elemen input angka dari DOM berdasarkan id-nya
  const inputEl = document.getElementById("angka");

  // Ambil nilai yang diketik pengguna, lalu ubah dari string ke bilangan bulat
  const n = parseInt(inputEl.value, 10);

  // Ambil elemen div untuk menampilkan hasil ke layar
  const elHasil = document.getElementById("hasil");

  // Ambil elemen div untuk menampilkan angka hasil akhir faktorial
  const elHasilAngka = document.getElementById("hasilAngka");

  // Ambil elemen div untuk menampilkan notasi seperti "5! = ..."
  const elNotasi = document.getElementById("hasilNotasi");

  // Ambil elemen div untuk menampilkan jejak proses perkalian langkah demi langkah
  const elProses = document.getElementById("prosesPerkalian");

  // Ambil elemen div untuk menampilkan pesan kesalahan jika input tidak valid
  const elError = document.getElementById("error");

  // Sembunyikan kotak hasil terlebih dahulu sebelum perhitungan baru dimulai
  elHasil.classList.add("hidden");

  // Sembunyikan pesan error sebelum perhitungan baru dimulai
  elError.classList.add("hidden");

  // --- VALIDASI INPUT ---

  // Cek apakah nilai input kosong atau bukan angka (NaN = Not a Number)
  if (inputEl.value === "" || isNaN(n)) {
    // Tampilkan pesan error karena input kosong atau bukan angka
    tampilkanError("Input tidak valid. Masukkan bilangan bulat.");

    // Hentikan eksekusi fungsi, tidak perlu lanjut menghitung
    return;
  }

  // Cek apakah angka yang dimasukkan lebih kecil dari 0 (faktorial tidak terdefinisi)
  if (n < 0) {
    // Tampilkan pesan error karena faktorial bilangan negatif tidak ada
    tampilkanError("Faktorial tidak terdefinisi untuk bilangan negatif.");

    // Hentikan eksekusi fungsi
    return;
  }

  // Cek apakah angka melebihi 170 (JavaScript tidak bisa menghitung 171! ke atas, hasilnya Infinity)
  if (n > 170) {
    // Tampilkan pesan error karena hasilnya terlalu besar untuk ditampung tipe Number
    tampilkanError("Angka terlalu besar. Maksimum yang didukung adalah 170.");

    // Hentikan eksekusi fungsi
    return;
  }

  // --- PROSES PERHITUNGAN FAKTORIAL ---

  // Panggil fungsi kalkulasi dan simpan objek hasilnya (berisi nilai + jejak langkah)
  const hasil = kalkulasiFaktorial(n);

  // --- TAMPILKAN HASIL KE LAYAR ---

  // Tulis notasi matematika di pojok kanan, misalnya: "5! = 5 × 4 × 3 × 2 × 1"
  elNotasi.textContent = `${n}!`;

  // Tulis angka hasil akhir faktorial ke elemen tampilan hasil
  elHasilAngka.textContent = hasil.nilai.toLocaleString("id-ID");

  // Tulis rantai perkalian lengkap (jejak proses) ke elemen tampilan proses
  elProses.textContent = hasil.jejak;

  // Tampilkan kotak hasil dengan menghapus kelas "hidden" agar terlihat
  elHasil.classList.remove("hidden");
}

// ============================================================
// Fungsi: kalkulasiFaktorial(n)
// Tujuan: Menghitung nilai n! menggunakan perulangan for loop
// Mengembalikan: objek { nilai, jejak }
// ============================================================
function kalkulasiFaktorial(n) {
  // Kasus khusus: 0! = 1 adalah aturan matematika (factorial of zero is 1)
  if (n === 0) {
    // Langsung kembalikan objek dengan nilai 1 dan keterangan khusus tanpa perlu loop
    return { nilai: 1, jejak: "0! = 1  (definisi matematika)" };
  }

  // Inisialisasi variabel "akumulator" yang menyimpan hasil perkalian sementara
  // Dimulai dari 1 karena 1 adalah elemen netral untuk perkalian (tidak mengubah nilai)
  let akumulasi = 1;

  // Buat array kosong untuk menyimpan setiap angka yang terlibat dalam rantai perkalian
  // Ini digunakan untuk menampilkan proses, misalnya: 5 × 4 × 3 × 2 × 1
  const langkahPerkalian = [];

  // Mulai perulangan for dari angka n, turun satu per satu, sampai mencapai angka 1
  // Contoh untuk n=5: i akan bernilai 5, 4, 3, 2, 1 secara berurutan
  for (let i = n; i >= 1; i--) {
    // Kalikan nilai akumulasi saat ini dengan angka i yang sedang diproses
    // Iterasi 1 (i=5): akumulasi = 1 × 5 = 5
    // Iterasi 2 (i=4): akumulasi = 5 × 4 = 20
    // Iterasi 3 (i=3): akumulasi = 20 × 3 = 60
    // Iterasi 4 (i=2): akumulasi = 60 × 2 = 120
    // Iterasi 5 (i=1): akumulasi = 120 × 1 = 120  ← hasil akhir
    akumulasi = akumulasi * i;

    // Tambahkan angka i ke dalam array langkahPerkalian untuk dicatat sebagai jejak
    // Setelah loop selesai (untuk n=5), array akan berisi: [5, 4, 3, 2, 1]
    langkahPerkalian.push(i);
  }

  // Gabungkan semua angka dalam array menjadi satu string dengan pemisah " × "
  // Contoh: [5, 4, 3, 2, 1].join(" × ")  →  "5 × 4 × 3 × 2 × 1"
  const rantaiPerkalian = langkahPerkalian.join(" × ");

  // Susun string jejak lengkap yang memperlihatkan persamaan faktorial secara utuh
  // Contoh: "5! = 5 × 4 × 3 × 2 × 1 = 120"
  const jejak = `${n}! = ${rantaiPerkalian} = ${akumulasi.toLocaleString("id-ID")}`;

  // Kembalikan objek berisi nilai akhir faktorial dan string jejak proses perkalian
  return { nilai: akumulasi, jejak: jejak };
}

// ============================================================
// Fungsi: tampilkanError(pesan)
// Tujuan: Menampilkan teks pesan kesalahan ke elemen error di HTML
// ============================================================
function tampilkanError(pesan) {
  // Ambil elemen div error dari DOM berdasarkan id-nya
  const elError = document.getElementById("error");

  // Isi teks elemen error dengan pesan yang diterima sebagai argumen
  elError.textContent = "⚠ " + pesan;

  // Tampilkan elemen error dengan menghapus kelas "hidden"
  elError.classList.remove("hidden");
}

// ============================================================
// Fitur tambahan: tekan tombol Enter untuk langsung menghitung
// ============================================================

// Pilih elemen input angka dari DOM untuk dipasangi event listener
const inputAngka = document.getElementById("angka");

// Pasang event listener yang mendengarkan setiap kali tombol keyboard ditekan
inputAngka.addEventListener("keydown", function (event) {
  // Periksa apakah tombol yang ditekan adalah "Enter"
  if (event.key === "Enter") {
    // Jika ya, panggil fungsi hitungFaktorial() seolah-olah tombol diklik
    hitungFaktorial();
  }
});
