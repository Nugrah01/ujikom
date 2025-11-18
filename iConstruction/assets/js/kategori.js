document.addEventListener("DOMContentLoaded", () => {
    const token = localStorage.getItem("token");
    const tableBody = document.getElementById("kategoriTable");
    const form = document.getElementById("formKategori");
    const inputNama = document.getElementById("namaKategori");
    const inputId = document.getElementById("kategoriId");
    const btnCancel = document.getElementById("btnCancel");

    // Proteksi login
    if (!token) {
        alert("Anda harus login terlebih dahulu!");
        window.location.href = "admin.html";
        return;
    }

    // Ambil data kategori
    async function loadKategori() {
        tableBody.innerHTML = `<tr><td colspan="4">Memuat data...</td></tr>`;
        try {
            const res = await fetch("http://localhost:8000/api/kategori", {
                headers: { Authorization: `Bearer ${token}` },
            });
            const data = await res.json();

            if (data.length === 0) {
                tableBody.innerHTML = `<tr><td colspan="4">Belum ada kategori.</td></tr>`;
                return;
            }

            tableBody.innerHTML = data
                .map(
                    (item, i) => `
                <tr>
                    <td>${item.id}</td>
                    <td>${item.nama}</td>
                    <td>${new Date(item.created_at).toLocaleDateString()}</td>
                    <td>
                        <button class="btn-delete" onclick="hapusKategori(${item.id})"><i class="fa-solid fa-trash"></i></button>
                    </td>
                </tr>`
                )
                .join("");
        } catch (err) {
            console.error("Gagal memuat kategori:", err);
        }
    }

    // Tambah / Update kategori
    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        const nama = inputNama.value.trim();
        const id = inputId.value;

        if (!nama) return alert("Nama kategori wajib diisi!");

        const url = id
            ? `http://localhost:8000/api/kategori/${id}`
            : "http://localhost:8000/api/kategori";

        const method = id ? "PUT" : "POST";

        try {
            const res = await fetch(url, {
                method,
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({ nama }),
            });

            if (res.ok) {
                alert(id ? "Kategori berhasil diperbarui!" : "Kategori berhasil ditambahkan!");
                form.reset();
                inputId.value = "";
                btnCancel.style.display = "none";
                loadKategori();
            } else {
                alert("Gagal menyimpan kategori.");
            }
        } catch (err) {
            console.error("Error:", err);
        }
    });

    // Fungsi global (edit & hapus)
    window.editKategori = (id, nama) => {
        inputId.value = id;
        inputNama.value = nama;
        btnCancel.style.display = "inline-block";
        inputNama.focus();
    };

    window.hapusKategori = async (id) => {
        if (!confirm("Yakin ingin menghapus kategori ini?")) return;
        try {
            const res = await fetch(`http://localhost:8000/api/kategori/${id}`, {
                method: "DELETE",
                headers: { Authorization: `Bearer ${token}` },
            });

            if (res.ok) {
                alert("Kategori berhasil dihapus!");
                loadKategori();
            } else {
                alert("Gagal menghapus kategori.");
            }
        } catch (err) {
            console.error(err);
        }
    };

    btnCancel.addEventListener("click", () => {
        form.reset();
        inputId.value = "";
        btnCancel.style.display = "none";
    });

    document.getElementById("logoutBtn").addEventListener("click", () => {
        localStorage.clear();
        alert("Logout berhasil!");
        window.location.href = "login.html";
    });

    loadKategori();
});
  const toggle = document.querySelector('.menu-toggle');
  const sidebar = document.querySelector('.sidebar');

  toggle.addEventListener('click', () => {
    sidebar.classList.toggle('active');
  });
