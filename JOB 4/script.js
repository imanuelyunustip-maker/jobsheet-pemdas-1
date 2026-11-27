// =================================================================
// Kegiatan 1: Eksplorasi Sintaks Dasar JS
// =================================================================

// Menguji coba koneksi file skrip
console.log("Berkas script.js berhasil terhubung dengan HTML!");

// Eksplorasi Variabel dan Operator Aritmatika
const kkmNilai = 75;
let nilaiUjian = 82;
let selisihSkor = nilaiUjian - kkmNilai;

console.log("Nilai Ujian Masuk:", nilaiUjian);
console.log("Batas Kelulusan (KKM):", kkmNilai);
console.log("Selisih Nilai Ke KKM:", selisihSkor);


// =================================================================
// Kegiatan 2: Logika Percabangan (if-else) & Fungsi (Functions)
// MODIFIKASI TUGAS MANDIRI: Detektor Grade Nilai Alfabet Otomatis
// =================================================================

function evaluasiSkor(nama, skor) {
    let status = "";
    let grade = "";

    // 1. Logika menentukan Grade
    if (skor >= 90) {
        grade = " (Grade: A - Istimewa)";
    } else if (skor >= 80) {
        grade = " (Grade: B - Baik)";
    } else if (skor >= 75) {
        grade = " (Grade: C - Cukup)";
    } else {
        grade = " (Grade: D - Kurang)";
    }

    // 2. Logika percabangan mengecek kelulusan + menggabungkan Grade
    if (skor >= 75) {
        status = "Selamat " + nama + ", Anda dinyatakan LULUS mata pelajaran Pemrograman!" + grade;
    } else {
        status = "Maaf " + nama + ", Anda Belum Lulus KKM. Silakan mengikuti program Remedial." + grade;
    }

    return status;
}

// Uji coba memanggil fungsi lewat console log
let hasilUji = evaluasiSkor("Rian", 80);
console.log("Hasil Fungsi Test:", hasilUji);


// =================================================================
// Kegiatan 3: Manipulasi Elemen HTML (DOM Manipulation)
// =================================================================

// A. Seleksi elemen DOM masukan dan tombol
const tombolProses = document.getElementById('btn-proses');
const elemenHasil = document.getElementById('box-hasil');

// B. Memasang event listener klik pada tombol proses data nilai
if (tombolProses) {
    tombolProses.onclick = function() {
        // Mengambil value teks dari input form HTML
        let namaSiswa = document.getElementById('input-nama').value;
        let nilaiSiswa = document.getElementById('input-nilai').value;

        // Validasi sederhana: memastikan kolom input tidak kosong
        if (namaSiswa === "" || nilaiSiswa === "") {
            elemenHasil.innerText = "Peringatan: Mohon isi Nama dan Nilai terlebih dahulu!";
            elemenHasil.style.color = "#dc2626"; // Warna merah
            elemenHasil.style.borderLeftColor = "#dc2626";
            return;
        }

        // Konversi tipe data nilai dari String ke Angka (Number)
        let nilaiAngka = Number(nilaiSiswa);

        // Memanggil fungsi logika evaluasiSkor
        let kalimatKesimpulan = evaluasiSkor(namaSiswa, nilaiAngka);

        // C. Manipulasi DOM: Memasukkan kalimat hasil ke dalam kotak hasil
        elemenHasil.innerText = kalimatKesimpulan;

        // Memberikan sentuhan warna dinamis berdasarkan kelulusan
        if (nilaiAngka >= 75) {
            elemenHasil.style.color = "#15803d"; // Warna teks hijau
            elemenHasil.style.borderLeftColor = "#15803d";
        } else {
            elemenHasil.style.color = "#b91c1c"; // Warna teks merah maroon
            elemenHasil.style.borderLeftColor = "#b91c1c";
        }
    };
}


// =================================================================
// Kegiatan 4: Perulangan Logika & Fitur Dark Mode Toggle
// =================================================================

// --- IMPLEMENTASI PERULANGAN LOGIKA (LOOPING) ---
const tombolLoop = document.getElementById('btn-loop');
const elemenBoxLoop = document.getElementById('box-loop');

if (tombolLoop) {
    tombolLoop.onclick = function() {
        let penampungTeks = "";

        // Logika perulangan mencetak deret angka dari 1 sampai 5
        for (let i = 1; i <= 5; i++) {
            penampungTeks += "Mencetak Baris Angka ke-" + i + "<br>";
        }

        // Manipulasi DOM menyuntikkan teks berupa format HTML
        elemenBoxLoop.innerHTML = penampungTeks;
        elemenBoxLoop.style.fontStyle = "normal";
    };
}

// --- IMPLEMENTASI DARK MODE TOGGLE ---
const tombolTema = document.getElementById('btn-togle') || document.getElementById('btn-toggle');

if (tombolTema) {
    tombolTema.onclick = function() {
        // Menambahkan atau menghapus class 'dark-theme' pada elemen <body>
        document.body.classList.toggle('dark-theme');

        // Memeriksa status dark-theme
        if (document.body.classList.contains('dark-theme')) {
            tombolTema.innerText = "Mode Terang";
            tombolTema.style.backgroundColor = "#e2e8f0";
            tombolTema.style.color = "#1e293b";
        } else {
            tombolTema.innerText = "Mode Gelap";
            tombolTema.style.backgroundColor = "#334155";
            tombolTema.style.color = "#ffffff";
        }
    };
}