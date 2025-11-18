document.addEventListener("DOMContentLoaded", async () => {

    const token = localStorage.getItem("token");
    if (!token) {
      alert("Silakan login terlebih dahulu!");
      window.location.href = "index.html";
      return;
    }

    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");

    const judul = document.getElementById("judul");
    const kategori = document.getElementById("kategori_id");
    const deskripsi = document.getElementById("deskripsi");
    const preview = document.getElementById("preview");
    const formEdit = document.getElementById("formEdit");

    // ===========================
    // LOAD KATEGORI
    // ===========================
    async function loadKategori() {
      const res = await fetch("http://127.0.0.1:8000/api/kategori");
      const data = await res.json();

      kategori.innerHTML = `<option value="">Pilih kategori</option>`;

      data.forEach(k => {
        kategori.innerHTML += `<option value="${k.id}">${k.nama}</option>`;
      });
    }

    // ===========================
    // LOAD DETAIL GALERI
    // ===========================
    async function loadDetail() {
      const res = await fetch(`http://127.0.0.1:8000/api/galeri/${id}`);
      const g = await res.json();

      judul.value = g.judul;
      kategori.value = g.kategori_id;
      deskripsi.value = g.deskripsi || "";

      // Path gambar
      const url = g.gambar_url 
        ? g.gambar_url 
        : `http://127.0.0.1:8000/storage/${g.gambar}`;

      preview.src = url;
    }

    // ===========================
    // SUBMIT UPDATE
    // ===========================
    formEdit.addEventListener("submit", async (e) => {
      e.preventDefault();

      const formData = new FormData();
      formData.append("judul", judul.value);
      formData.append("kategori_id", kategori.value);
      formData.append("deskripsi", deskripsi.value);
      formData.append("_method", "PUT");

      const file = document.getElementById("gambar").files[0];
      if (file) formData.append("gambar", file);

      const res = await fetch(`http://127.0.0.1:8000/api/galeri/${id}`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      const result = await res.json();

      if (res.ok) {
        alert("Galeri berhasil diperbarui!");
        window.location.href = "admin-galeri.html";
      } else {
        alert("Gagal update: " + (result.message || "Terjadi kesalahan"));
      }
    });

    await loadKategori();
    await loadDetail();
});
