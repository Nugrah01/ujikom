document.addEventListener("DOMContentLoaded", async () => {
  const token = localStorage.getItem("token");
  const galeriTable = document.getElementById("galeriTable");
  const kategoriSelect = document.getElementById("kategori_id");
  const kategoriEditSelect = document.getElementById("edit_kategori_id");
  const formGaleri = document.getElementById("formGaleri");

  // Modal
  const editModal = document.getElementById("editModal");
  const closeModal = document.querySelector(".close");
  const formEditGaleri = document.getElementById("formEditGaleri");

  if (!token) {
    alert("Silakan login terlebih dahulu!");
    window.location.href = "admin.html";
    return;
  }

  // ===== Fetch kategori untuk dropdown =====
  async function loadKategori() {
    try {
      const res = await fetch("http://127.0.0.1:8000/api/kategori", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      kategoriSelect.innerHTML = `<option value="">Pilih kategori</option>`;
      kategoriEditSelect.innerHTML = `<option value="">Pilih kategori</option>`;
      data.forEach(k => {
        kategoriSelect.innerHTML += `<option value="${k.id}">${k.nama}</option>`;
        kategoriEditSelect.innerHTML += `<option value="${k.id}">${k.nama}</option>`;
      });
    } catch (err) {
      console.error("Gagal memuat kategori:", err);
    }
  }

  // ===== Fetch galeri =====
  async function loadGaleri() {
    galeriTable.innerHTML = `<tr><td colspan="6">Memuat data...</td></tr>`;
    try {
      const res = await fetch("http://127.0.0.1:8000/api/galeri", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const galeri = await res.json();

      if (galeri.length === 0) {
        galeriTable.innerHTML = `<tr><td colspan="6">Belum ada galeri.</td></tr>`;
        return;
      }

      galeriTable.innerHTML = galeri.map(g => `
        <tr>
          <td>${g.id}</td>
          <td><img src="${g.gambar_url || "http://127.0.0.1:8000/storage/" + g.foto}" alt="${g.judul}" class="thumb"></td>
          <td>${g.judul}</td>
          <td>${g.kategori?.nama || g.kategori_id}</td>
          <td>${g.deskripsi || '-'}</td>
          <td>
            <button class="btn-edit" data-id="${g.id}">
              <i class="fa-solid fa-pen-to-square"></i>
            </button>
            <button class="btn-delete" data-id="${g.id}">
              <i class="fa-solid fa-trash"></i>
            </button>
          </td>
        </tr>
      `).join("");

      document.querySelectorAll(".btn-edit").forEach(btn => {
        btn.addEventListener("click", () => openEditModal(btn.dataset.id));
      });
      document.querySelectorAll(".btn-delete").forEach(btn => {
        btn.addEventListener("click", () => deleteGaleri(btn.dataset.id));
      });

    } catch (err) {
      console.error("Gagal memuat galeri:", err);
    }
  }

  // ===== Tambah galeri =====
  formGaleri.addEventListener("submit", async (e) => {
    e.preventDefault();

    const formData = new FormData(formGaleri);

    try {
      const res = await fetch("http://127.0.0.1:8000/api/galeri", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });
      const result = await res.json();

      if (res.ok) {
        alert("✅ Galeri berhasil ditambahkan!");
        formGaleri.reset();
        loadGaleri();
      } else {
        alert("❌ Gagal menambah galeri: " + (result.message || "Terjadi kesalahan"));
      }
    } catch (err) {
      console.error("Error:", err);
    }
  });

  // ===== Buka modal edit =====
  async function openEditModal(id) {
    try {
      const res = await fetch(`http://127.0.0.1:8000/api/galeri/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const g = await res.json();

      document.getElementById("edit_id").value = g.id;
      document.getElementById("edit_judul").value = g.judul;
      document.getElementById("edit_kategori_id").value = g.kategori_id;
      document.getElementById("edit_deskripsi").value = g.deskripsi || "";

      editModal.style.display = "block";
    } catch (err) {
      console.error("Gagal membuka modal edit:", err);
    }
  }

  // ===== Tutup modal =====
  closeModal.addEventListener("click", () => {
    editModal.style.display = "none";
  });
  window.onclick = (e) => {
    if (e.target === editModal) editModal.style.display = "none";
  };

  // ===== Simpan perubahan dari modal =====
  formEditGaleri.addEventListener("submit", async (e) => {
    e.preventDefault();

    const id = document.getElementById("edit_id").value;
    const formData = new FormData();
    formData.append("judul", document.getElementById("edit_judul").value);
    formData.append("kategori_id", document.getElementById("edit_kategori_id").value);
    formData.append("deskripsi", document.getElementById("edit_deskripsi").value);
    const gambar = document.getElementById("edit_gambar").files[0];
    if (gambar) formData.append("gambar", gambar);
    formData.append("_method", "PUT");

    try {
      const res = await fetch(`http://127.0.0.1:8000/api/galeri/${id}`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });

      if (res.ok) {
        alert("✅ Galeri berhasil diperbarui!");
        editModal.style.display = "none";
        loadGaleri();
      } else {
        const errData = await res.json();
        alert("❌ Gagal memperbarui galeri: " + (errData.message || "Terjadi kesalahan"));
      }
    } catch (err) {
      console.error("Gagal update:", err);
    }
  });

  // ===== Hapus galeri =====
  async function deleteGaleri(id) {
    if (!confirm("Yakin ingin menghapus galeri ini?")) return;
    try {
      const res = await fetch(`http://127.0.0.1:8000/api/galeri/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.ok) {
        alert("🗑️ Galeri berhasil dihapus.");
        loadGaleri();
      } else {
        alert("Gagal menghapus galeri.");
      }
    } catch (err) {
      console.error("Gagal hapus galeri:", err);
    }
  }

  // ===== Sidebar Toggle & Logout =====
  document.querySelector(".menu-toggle").addEventListener("click", () => {
    document.querySelector(".sidebar").classList.toggle("active");
  });

  document.getElementById("logoutBtn").addEventListener("click", () => {
    localStorage.clear();
    window.location.href = "index.html";
  });

  // ===== Load awal =====
  await loadKategori();
  await loadGaleri();
});
