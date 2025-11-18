    let galleryData = [];
    let filteredData = [];
    const API_BASE = 'http://127.0.0.1:8000'; // ubah sesuai API kamu

    document.addEventListener('DOMContentLoaded', () => {
      checkAuth();
      loadGalleryData();
      setupSearch();
    });



    async function loadGalleryData() {
      try {
        const token = localStorage.getItem("token");
        if (!token) throw new Error("Token tidak ditemukan. Silakan login.");

        const response = await fetch(`${API_BASE}/api/galeri`, {
          headers: {
            "Authorization": `Bearer ${token}`,
            "Accept": "application/json"
          }
        });

        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

        const result = await response.json();
        galleryData = result.data ?? result;
        filteredData = [...galleryData];

        renderGallery(filteredData);
        updateStats();

      } catch (error) {
        console.error('Error loading gallery data:', error);
        showError('Gagal memuat data galeri. Periksa token atau koneksi API Anda.');
      }
    }

    function renderGallery(data) {
      const container = document.getElementById('galleryContainer');

      if (data.length === 0) {
        container.innerHTML = `
          <div class="empty-state">
            <i class="fas fa-images"></i>
            <h3>Tidak ada galeri ditemukan</h3>
            <p>Belum ada data galeri atau hasil pencarian tidak ditemukan.</p>
          </div>`;
        return;
      }

      const galleryHTML = data.map(item => {
        // cek gambar & kategori null
        const gambar = item.gambar ? item.gambar.replace('public/', '') : '';
        const kategori = item.kategori ? item.kategori.nama : 'Tidak Ada';
        const imgUrl = gambar ? `${API_BASE}/storage/${gambar}` :
          'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 400 300%22%3E%3Crect width=%22400%22 height=%22300%22 fill=%22%23f0f0f0%22/%3E%3Ctext x=%22200%22 y=%22150%22 text-anchor=%22middle%22 fill=%22%23999%22 font-size=%2224%22%3EGambar tidak tersedia%3C/text%3E%3C/svg%3E';

        return `
        <div class="gallery-item">
          <img src="${imgUrl}" alt="${item.judul}" class="gallery-image">
          <div class="gallery-content">
            <h4 class="gallery-title">${item.judul}</h4>
            <p class="gallery-description">${item.deskripsi ?? ''}</p>
            <div class="gallery-meta">
              <span class="category-badge">${kategori}</span>
              <span class="gallery-date">${formatDate(item.created_at)}</span>
            </div>
            <div class="gallery-actions">
              <button class="action-btn btn-edit" onclick="editGallery(${item.id})">
                <i class="fas fa-edit"></i> Edit
              </button>
              <button class="action-btn btn-delete" onclick="deleteGallery(${item.id})">
                <i class="fas fa-trash"></i> Hapus
              </button>
            </div>
          </div>
        </div>`;
      }).join('');

      container.innerHTML = `<div class="gallery-grid">${galleryHTML}</div>`;
    }

    function updateStats() {
      const totalImages = galleryData.length;
      const categories = [...new Set(galleryData.map(item => item.kategori ? item.kategori.nama : ''))];
      const totalCategories = categories.filter(c => c !== '').length;
      const today = new Date().toDateString();
      const recentUploads = galleryData.filter(item =>
        new Date(item.created_at).toDateString() === today).length;

      document.getElementById('totalImages').textContent = totalImages;
      document.getElementById('totalCategories').textContent = totalCategories;
      document.getElementById('recentUploads').textContent = recentUploads;
    }

    function setupSearch() {
      const searchInput = document.getElementById('searchInput');
      let searchTimeout;

      searchInput.addEventListener('input', function () {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
          const query = this.value.toLowerCase().trim();

          if (query === '') {
            filteredData = [...galleryData];
          } else {
            filteredData = galleryData.filter(item =>
              (item.judul ?? '').toLowerCase().includes(query) ||
              (item.deskripsi ?? '').toLowerCase().includes(query) ||
              (item.kategori ? item.kategori.nama.toLowerCase().includes(query) : false)
            );
          }
          renderGallery(filteredData);
        }, 300);
      });
    }

    function formatDate(dateString) {
      const options = {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      };
      return new Date(dateString).toLocaleDateString('id-ID', options);
    }

    function showError(message) {
      const errorDiv = document.getElementById('errorMessage');
      errorDiv.textContent = message;
      errorDiv.style.display = 'block';
      setTimeout(() => errorDiv.style.display = 'none', 5000);
    }

    function addNewGallery() {
      alert('Fitur tambah gallery akan segera ditambahkan');
    }

   function addNewGallery() {
  document.getElementById('addGalleryModal').style.display = 'flex';
}
function closeModal() {
  document.getElementById('addGalleryModal').style.display = 'none';
  document.getElementById('addGalleryForm').reset();
}
document.getElementById('addGalleryForm').addEventListener('submit', submitNewGallery);

async function submitNewGallery(e) {
  e.preventDefault();
  const token = localStorage.getItem('token');
  if (!token) return alert('Token tidak ditemukan');

  const form = e.target;
  const formData = new FormData(form);

  try {
    const response = await fetch(`${API_BASE}/api/galeri`, {
      method: 'POST',
      headers: {
        "Authorization": `Bearer ${token}`
      },
      body: formData
    });

    if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);
    await response.json();

    alert('Galeri berhasil ditambahkan');
    closeModal();
    loadGalleryData();
  } catch (err) {
    console.error(err);
    alert('Gagal menambah galeri');
  }
}


    function editGallery(id) {
      alert(`Edit gallery dengan ID: ${id}`);
    }

    async function deleteGallery(id) {
      if (!confirm('Apakah Anda yakin ingin menghapus gallery ini?')) return;

      try {
        const token = localStorage.getItem("token");
        const response = await fetch(`${API_BASE}/api/galeri/${id}`, {
          method: 'DELETE',
          headers: {
            "Authorization": `Bearer ${token}`,
            "Accept": "application/json"
          }
        });

        if (response.ok) {
          loadGalleryData();
          alert('Gallery berhasil dihapus');
        } else {
          throw new Error('Gagal menghapus gallery');
        }
      } catch (error) {
        console.error('Error deleting gallery:', error);
        showError('Gagal menghapus gallery');
      }
    }

    function logout() {
      if (confirm('Apakah Anda yakin ingin logout?')) {
        localStorage.removeItem('token');
        window.location.href = 'index.html';
      }
    }