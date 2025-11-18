document.addEventListener('DOMContentLoaded', async () => {
  const galleryGrid = document.getElementById('galleryGrid');
  const searchInput = document.getElementById('searchInput');
  let galleries = [];

  async function loadGalleries() {
    try {
      const response = await fetch('http://127.0.0.1:8000/api/galeri');
      if (!response.ok) throw new Error('Gagal memuat data galeri');

      galleries = await response.json();
      renderGallery(galleries);
    } catch (error) {
      console.error(error);
      galleryGrid.innerHTML = `<p class="text-danger">Gagal memuat galeri. Pastikan server Laravel sedang berjalan.</p>`;
    }
  }

  function renderGallery(data) {
    if (data.length === 0) {
      galleryGrid.innerHTML = `<p class="text-muted">Tidak ada galeri ditemukan.</p>`;
      return;
    }

    galleryGrid.innerHTML = data.map(item => `
      <div class="gallery-card" data-aos="zoom-in">
        <img src="http://127.0.0.1:8000/storage/${item.gambar}" alt="${item.judul}">
        <div class="card-content">
          <h5>${item.judul}</h5>
          <p>${item.deskripsi}</p>
          <small>Kategori: ${item.kategori?.nama || 'Tanpa Kategori'}</small>
        </div>
      </div>
    `).join('');
  }

  // Fungsi pencarian
  searchInput.addEventListener('input', (e) => {
    const keyword = e.target.value.toLowerCase();
    const filtered = galleries.filter(item =>
      item.judul.toLowerCase().includes(keyword) ||
      item.kategori?.nama.toLowerCase().includes(keyword)
    );
    renderGallery(filtered);
  });

  loadGalleries();
});
