document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('formTambahGaleri');
  const btnKembali = document.getElementById('btnKembali');

  // Ambil token dari localStorage
  let token = localStorage.getItem('token');
  if (!token) {
    alert('Silakan login terlebih dahulu!');
    window.location.href = 'admin.html';
    return;
  }

  // Tombol kembali ke dashboard
  btnKembali.addEventListener('click', () => {
    window.location.href = 'admin-dashboard.html';
  });

  // Event submit form
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    let formData = new FormData(form);

    try {
      let response = await fetch('http://localhost:8000/api/galeri', {
        method: 'POST',
        headers: {
          "Authorization": "Bearer " + token
        },
        body: formData
      });

      let result = await response.json();
      if (response.ok) {
        alert('Galeri berhasil ditambahkan!');
        window.location.href = '../admin-dashboard.html';
      } else {
        alert('Gagal menambahkan galeri: ' + (result.message || 'Terjadi kesalahan'));
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Terjadi kesalahan saat mengirim data');
    }
  });
});
