// ===== Ambil elemen dari HTML =====
const form = document.getElementById("form");
const inputDeskripsi = document.getElementById("deskripsi");
const inputJumlah = document.getElementById("jumlah");
const inputJenis = document.getElementById("jenis");
const inputTanggal = document.getElementById("tanggal");
const listTransaksi = document.getElementById("list-transaksi");
const elSaldo = document.getElementById("saldo");
const elPemasukan = document.getElementById("total-pemasukan");
const elPengeluaran = document.getElementById("total-pengeluaran");
const elSaldoAwal = document.getElementById("saldo-awal");
const elNamaBulan = document.getElementById("nama-bulan");
const btnSebelum = document.getElementById("bulan-sebelum");
const btnSesudah = document.getElementById("bulan-sesudah");
const inputKategori = document.getElementById("kategori");
const listKategori = document.getElementById("list-kategori");
const elPie = document.getElementById("pie");
const btnEkspor = document.getElementById("btn-ekspor");
const btnImpor = document.getElementById("btn-impor");
const fileImpor = document.getElementById("file-impor");
const elJudulForm = document.getElementById("judul-form");
const btnSubmit = document.getElementById("btn-submit");
const btnBatal = document.getElementById("btn-batal");
const elLabelStatus = document.getElementById("label-status");
const btnTutup = document.getElementById("btn-tutup");

// ===== Data =====
let transaksi = JSON.parse(localStorage.getItem("transaksi")) || [];

const KATEGORI_PENGELUARAN = [
    "Makan",
    "Transport",
    "Bensin",
    "Belanja",
    "Skincare",
    "Kuliah",
    "Ngasih Mamah",
    "Tagihan",
    "Hiburan",
    "Lainnya",
];

const KATEGORI_PEMASUKAN = ["Uang Saku", "Gaji", "Lainnya"];

function isiKategori() {
    const daftar =
        inputJenis.value === "pemasukan" ? KATEGORI_PEMASUKAN : KATEGORI_PENGELUARAN;

    inputKategori.innerHTML = "";

    daftar.forEach(function (nama) {
        const opsi = document.createElement("option");
        opsi.textContent = nama;
        inputKategori.appendChild(opsi);
    });
}

let idEdit = null;

function pilihKategori(nama) {
    const ada = Array.from(inputKategori.options).some(function (o) {
        return o.value === nama;
    });

    if (!ada) {
        const opsi = document.createElement("option");
        opsi.textContent = nama;
        inputKategori.appendChild(opsi);
    }

    inputKategori.value = nama;
}

function mulaiEdit(t) {
    idEdit = t.id;

    inputDeskripsi.value = t.deskripsi;
    inputJumlah.value = t.jumlah.toLocaleString("id-ID");
    inputJenis.value = t.jenis;
    isiKategori();
    pilihKategori(t.kategori || "Lainnya");
    inputTanggal.value = t.tanggal;

    elJudulForm.textContent = "Edit Transaksi";
    btnSubmit.textContent = "Simpan Perubahan";
    btnBatal.hidden = false;

    document
        .getElementById("form-transaksi")
        .scrollIntoView({ behavior: "smooth", block: "start" });
}

function keluarModeEdit() {
    idEdit = null;

    form.reset();
    isiKategori();
    inputTanggal.value = tanggalHariIni();

    elJudulForm.textContent = "Tambah Transaksi";
    btnSubmit.textContent = "Tambah";
    btnBatal.hidden = true;
}

let bulanTutup = JSON.parse(localStorage.getItem("bulanTutup")) || [];

function simpanBulanTutup() {
    localStorage.setItem("bulanTutup", JSON.stringify(bulanTutup));
}

function perbaruiStatusBulan() {
    const tutup = bulanTutup.includes(bulanDipilih);
    const sekarang = tanggalHariIni().slice(0, 7);

    btnTutup.hidden = !tutup && bulanDipilih > sekarang;

    if (tutup) {
        elLabelStatus.textContent = "Bulan ini sudah ditutup";
        elLabelStatus.className = "status-tutup";
        btnTutup.textContent = "Buka Kembali";
    } else if (bulanDipilih > sekarang) {
        elLabelStatus.textContent = "Bulan ini belum berjalan";
        elLabelStatus.className = "status-buka";
    } else {
        elLabelStatus.textContent = "Bulan ini masih terbuka";
        elLabelStatus.className = "status-buka";
        btnTutup.textContent = "Tutup Bulan";
    }
}

// ===== Fungsi bantu =====
function formatRupiah(angka) {
    return "Rp " + angka.toLocaleString("id-ID");
}

function formatTanggal(teks) {
    return new Date(teks + "T00:00:00").toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
    });
}

function tanggalHariIni() {
    return new Date().toLocaleDateString("sv-SE");
}

function simpan() {
    localStorage.setItem("transaksi", JSON.stringify(transaksi));
}

let bulanDipilih = tanggalHariIni().slice(0, 7);

function formatBulan(kode) {
    return new Date(kode + "-01T00:00:00").toLocaleDateString("id-ID", {
        month: "long",
        year: "numeric",
    });
}

function geserBulan(kode, arah) {
    const bagian = kode.split("-").map(Number);
    const d = new Date(bagian[0], bagian[1] - 1 + arah, 1);
    const bulan = String(d.getMonth() + 1).padStart(2, "0");
    return d.getFullYear() + "-" + bulan;
}


// ===== Format titik saat mengetik jumlah =====
inputJumlah.addEventListener("input", function () {
    const angka = this.value.replace(/\D/g, "");
    this.value = angka ? Number(angka).toLocaleString("id-ID") : "";
});

const WARNA_KATEGORI = {
    Makan: "#f472b6",
    Transport: "#c4b5fd",
    Belanja: "#93c5fd",
    Tagihan: "#fcd34d",
    Hiburan: "#6ee7b7",
    Pendidikan: "#fdba74",
    "Gaji/Uang Saku": "#a5b4fc",
    Lainnya: "#d1d5db",
};

const PALET_WARNA = [
    "#ec4899",
    "#3b82f6",
    "#f97316",
    "#8b5cf6",
    "#059669",
    "#ef4444",
    "#0d9488",
    "#c026d3",
    "#d97706",
    "#64748b",
];

const PUSAT = 100;
const RADIUS = 96;

// Mengubah sudut (0 derajat = jam 12, searah jarum jam) menjadi titik x,y
function titik(derajat, jari) {
    const rad = ((derajat - 90) * Math.PI) / 180;
    return {
        x: PUSAT + jari * Math.cos(rad),
        y: PUSAT + jari * Math.sin(rad),
    };
}

function amanTeks(teks) {
    return String(teks)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
}

// Tulisan di dalam irisan: nama + persen (irisan besar), persen saja (sedang), kosong (kecil)
function labelIrisan(nama, persen, derajatTengah) {
    const p = titik(derajatTengah, RADIUS * 0.64);
    const x = p.x.toFixed(1);
    const gaya = 'fill="#fff" font-family="Arial, sans-serif" font-weight="bold" text-anchor="middle"';

    if (persen >= 10) {
        const lebar = 2 * Math.PI * RADIUS * 0.64 * (persen / 100);
        const maks = Math.max(3, Math.floor(lebar / 4.8));
        const namaPendek = nama.length > maks ? nama.slice(0, maks - 1) + "…" : nama;

        return `<text x="${x}" y="${(p.y - 1).toFixed(1)}" font-size="8.5" ${gaya}>${amanTeks(namaPendek)}</text>
            <text x="${x}" y="${(p.y + 9).toFixed(1)}" font-size="8.5" ${gaya}>${Math.round(persen)}%</text>`;
    }

    if (persen >= 4) {
        return `<text x="${x}" y="${(p.y + 3).toFixed(1)}" font-size="7.5" ${gaya}>${Math.round(persen)}%</text>`;
    }

    return "";
}

function tampilkanKategori() {
    listKategori.innerHTML = "";

    // Urutan semua kategori yang pernah dipakai, supaya warnanya konsisten di tiap bulan
    const semuaKategori = [];
    transaksi.forEach(function (t) {
        const kat = t.kategori || "Lainnya";
        if (!semuaKategori.includes(kat)) semuaKategori.push(kat);
    });

    const total = {};
    let semua = 0;

    transaksi.forEach(function (t) {
        if (t.jenis !== "pengeluaran") return;
        if (t.tanggal.slice(0, 7) !== bulanDipilih) return;

        const kat = t.kategori || "Lainnya";
        total[kat] = (total[kat] || 0) + t.jumlah;
        semua += t.jumlah;
    });

    const daftar = Object.keys(total).sort(function (a, b) {
        return total[b] - total[a];
    });

    if (daftar.length === 0) {
        elPie.innerHTML = '<circle cx="100" cy="100" r="96" fill="#fce7f3"></circle>';
        listKategori.innerHTML = '<li class="kosong">Belum ada pengeluaran di bulan ini.</li>';
        return;
    }

    let irisan = "";
    let tulisan = "";
    let mulai = 0;

    daftar.forEach(function (kat) {
        const persen = (total[kat] / semua) * 100;
        const warna = PALET_WARNA[semuaKategori.indexOf(kat) % PALET_WARNA.length];
        const akhir = mulai + (persen / 100) * 360;
        const label = persen < 1 ? "&lt;1%" : Math.round(persen) + "%";

        if (daftar.length === 1) {
            irisan += `<circle cx="${PUSAT}" cy="${PUSAT}" r="${RADIUS}" fill="${warna}"></circle>`;
        } else {
            const a = titik(mulai, RADIUS);
            const b = titik(akhir, RADIUS);
            const besar = akhir - mulai > 180 ? 1 : 0;

            irisan += `<path d="M ${PUSAT} ${PUSAT} L ${a.x.toFixed(2)} ${a.y.toFixed(2)} A ${RADIUS} ${RADIUS} 0 ${besar} 1 ${b.x.toFixed(2)} ${b.y.toFixed(2)} Z" fill="${warna}" stroke="#fff" stroke-width="1.5"></path>`;
        }

        tulisan += labelIrisan(kat, persen, (mulai + akhir) / 2);
        mulai = akhir;

        const li = document.createElement("li");
        li.className = "kat-item";
        li.innerHTML = `
      <span class="kat-dot" style="background: ${warna}"></span>
      <span class="kat-nama"></span>
      <span class="kat-nilai">${formatRupiah(total[kat])} (${label})</span>
    `;
        li.querySelector(".kat-nama").textContent = kat;
        listKategori.appendChild(li);
    });

    // Gambar semua irisan dulu, baru tulisannya, supaya tulisan tidak tertutup irisan lain
    elPie.innerHTML = irisan + tulisan;
}

function hitungRingkasan() {
    let saldoAwal = 0;
    let pemasukan = 0;
    let pengeluaran = 0;

    transaksi.forEach(function (t) {
        const bulanT = t.tanggal.slice(0, 7);

        if (bulanT < bulanDipilih) {
            saldoAwal += t.jenis === "pemasukan" ? t.jumlah : -t.jumlah;
        } else if (bulanT === bulanDipilih) {
            if (t.jenis === "pemasukan") {
                pemasukan += t.jumlah;
            } else {
                pengeluaran += t.jumlah;
            }
        }
        tampilkanKategori();
    });

    elSaldoAwal.textContent = formatRupiah(saldoAwal);
    elPemasukan.textContent = formatRupiah(pemasukan);
    elPengeluaran.textContent = formatRupiah(pengeluaran);
    elSaldo.textContent = formatRupiah(saldoAwal + pemasukan - pengeluaran);
}

// ===== Tampilkan daftar transaksi =====
function tampilkan() {
    elNamaBulan.textContent = formatBulan(bulanDipilih);
    perbaruiStatusBulan();
    const terkunci = bulanTutup.includes(bulanDipilih);
    listTransaksi.innerHTML = "";

    const dataBulan = transaksi.filter(function (t) {
        return t.tanggal.slice(0, 7) === bulanDipilih;
    });

    if (dataBulan.length === 0) {
        listTransaksi.innerHTML = '<li class="kosong">Belum ada transaksi di bulan ini.</li>';
        hitungRingkasan();
        return;
    }

    const urut = [...dataBulan].sort(function (a, b) {
        if (a.tanggal !== b.tanggal) {
            return b.tanggal.localeCompare(a.tanggal);
        }
        return b.id - a.id;
    });

    urut.forEach(function (t) {
        const tanda = t.jenis === "pemasukan" ? "+" : "-";

        const li = document.createElement("li");
        li.className = "item";
        li.innerHTML = `
      <div class="item-info">
        <p class="item-deskripsi"></p>
        <p class="item-tanggal">${formatTanggal(t.tanggal)}</p>
        <span class="item-kategori"></span>
      </div>
      <div class="item-kanan">
        <span class="item-jumlah ${t.jenis}">${tanda} ${formatRupiah(t.jumlah)}</span>
        ${terkunci ? "" : `<div class="item-aksi">
          <button type="button" class="btn-edit" data-id="${t.id}">Edit</button>
          <button type="button" class="btn-hapus" data-id="${t.id}">Hapus</button>
        </div>`}
      </div>
    `;
        li.querySelector(".item-deskripsi").textContent = t.deskripsi;
        li.querySelector(".item-kategori").textContent = t.kategori || "Lainnya";
        listTransaksi.appendChild(li);
    });
    hitungRingkasan();
}


// ===== Tambah / simpan transaksi =====
form.addEventListener("submit", function (e) {
    e.preventDefault();

    const jumlah = Number(inputJumlah.value.replace(/\./g, ""));
    if (!jumlah) return;

    const bulanBaru = inputTanggal.value.slice(0, 7);
    const asli = transaksi.find(function (t) {
        return t.id === idEdit;
    });

    if (
        bulanTutup.includes(bulanBaru) ||
        (asli && bulanTutup.includes(asli.tanggal.slice(0, 7)))
    ) {
        alert(
            "Bulan itu sudah ditutup, jadi transaksinya tidak bisa ditambah atau diubah. Buka kembali bulannya lewat tombol di bagian atas kalau perlu."
        );
        return;
    }

    const data = {
        deskripsi: inputDeskripsi.value.trim(),
        jumlah: jumlah,
        jenis: inputJenis.value,
        tanggal: inputTanggal.value,
        kategori: inputKategori.value,
    };

    if (asli) {
        Object.assign(asli, data);
    } else {
        transaksi.push({ id: Date.now(), ...data });
    }

    simpan();
    bulanDipilih = bulanBaru;
    keluarModeEdit();
    tampilkan();
});

// === Hapus Transaksi ===
listTransaksi.addEventListener("click", function (e) {
    if (!e.target.classList.contains("btn-hapus")) return;

    const id = Number(e.target.dataset.id);
    if (idEdit === id) keluarModeEdit();
    transaksi = transaksi.filter(function (t) {
        return t.id !== id;
    });
    simpan();
    tampilkan();
});

// ===== Pindah bulan =====
btnSebelum.addEventListener("click", function () {
    bulanDipilih = geserBulan(bulanDipilih, -1);
    tampilkan();
});

btnSesudah.addEventListener("click", function () {
    bulanDipilih = geserBulan(bulanDipilih, 1);
    tampilkan();
});

inputJenis.addEventListener("change", isiKategori);

// ===== Ekspor data =====
btnEkspor.addEventListener("click", function () {
    if (transaksi.length === 0) {
        alert("Belum ada data untuk diekspor.");
        return;
    }

    const isi = JSON.stringify(
        { versi: 1, transaksi: transaksi, bulanTutup: bulanTutup },
        null,
        2
    );
    const blob = new Blob([isi], { type: "application/json" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "pencatat-keuangan-" + tanggalHariIni() + ".json";
    document.body.appendChild(a);
    a.click();
    a.remove();

    setTimeout(function () {
        URL.revokeObjectURL(url);
    }, 1000);
});

// ===== Impor data =====
btnImpor.addEventListener("click", function () {
    fileImpor.click();
});

fileImpor.addEventListener("change", function () {
    const file = fileImpor.files[0];
    if (!file) return;

    const pembaca = new FileReader();

    pembaca.onload = function () {
        try {
            const data = JSON.parse(pembaca.result);
            const masuk = Array.isArray(data) ? data : data.transaksi;
            if (!Array.isArray(masuk)) throw new Error("Format salah");

            const idAda = new Set(
                transaksi.map(function (t) {
                    return t.id;
                })
            );
            let tambah = 0;

            masuk.forEach(function (t) {
                const valid =
                    t &&
                    typeof t.id === "number" &&
                    typeof t.deskripsi === "string" &&
                    Number.isFinite(t.jumlah) &&
                    t.jumlah > 0 &&
                    (t.jenis === "pemasukan" || t.jenis === "pengeluaran") &&
                    /^\d{4}-\d{2}-\d{2}$/.test(t.tanggal) &&
                    !bulanTutup.includes(t.tanggal.slice(0, 7));

                if (valid && !idAda.has(t.id)) {
                    transaksi.push({
                        id: t.id,
                        deskripsi: t.deskripsi,
                        jumlah: t.jumlah,
                        jenis: t.jenis,
                        tanggal: t.tanggal,
                        kategori: typeof t.kategori === "string" ? t.kategori : "Lainnya",
                    });
                    idAda.add(t.id);
                    tambah++;
                }
            });

            if (Array.isArray(data.bulanTutup)) {
                data.bulanTutup.forEach(function (b) {
                    if (/^\d{4}-\d{2}$/.test(b) && !bulanTutup.includes(b)) {
                        bulanTutup.push(b);
                    }
                });
                simpanBulanTutup();
            }

            simpan();
            tampilkan();
            alert(tambah + " transaksi berhasil diimpor.");
        } catch (err) {
            alert("File tidak valid. Pastikan itu file hasil ekspor dari aplikasi ini.");
        }

        fileImpor.value = "";
    };

    pembaca.readAsText(file);
});

// ===== Edit transaksi =====
listTransaksi.addEventListener("click", function (e) {
    if (!e.target.classList.contains("btn-edit")) return;

    const id = Number(e.target.dataset.id);
    const t = transaksi.find(function (x) {
        return x.id === id;
    });

    if (t) mulaiEdit(t);
});

btnBatal.addEventListener("click", keluarModeEdit);

// ===== Tutup / buka bulan =====
btnTutup.addEventListener("click", function () {
    if (bulanTutup.includes(bulanDipilih)) {
        const yakin = confirm(
            "Buka kembali buku " + formatBulan(bulanDipilih) + "? Transaksi di bulan ini bisa diubah lagi."
        );
        if (!yakin) return;

        bulanTutup = bulanTutup.filter(function (b) {
            return b !== bulanDipilih;
        });
    } else {
        const yakin = confirm(
            "Tutup buku " + formatBulan(bulanDipilih) + "?\n\n" +
            "Saldo akhir " + elSaldo.textContent + " akan dibawa ke bulan berikutnya. " +
            "Setelah ditutup, transaksi di bulan ini tidak bisa ditambah, diubah, atau dihapus."
        );
        if (!yakin) return;

        bulanTutup.push(bulanDipilih);
    }

    simpanBulanTutup();
    tampilkan();
});
// ===== Jalankan saat halaman dibuka =====
inputTanggal.value = tanggalHariIni();
isiKategori();
bulanDipilih = inputTanggal.value.slice(0, 7);
tampilkan();