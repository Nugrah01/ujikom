document.addEventListener("DOMContentLoaded", async () => {
  const token = localStorage.getItem("token");
  const adminName = localStorage.getItem("adminName");
  const nameDisplay = document.getElementById("adminName");
  const kategoriCount = document.getElementById("kategoriCount");
  const galeriCount = document.getElementById("galeriCount");
  const ctx = document.getElementById("galeriChart").getContext("2d");
  const galleryGrid = document.getElementById("galleryGrid");

  nameDisplay.textContent = adminName || "Admin";

  // Proteksi login
  if (!token) {
    alert("Silakan login terlebih dahulu!");
    window.location.href = "admin.html";
    return;
  }

  try {
    const [kategoriRes, galeriRes] = await Promise.all([
      fetch("http://localhost:8000/api/kategori", {
        headers: { Authorization: `Bearer ${token}` },
      }),
      fetch("http://localhost:8000/api/galeri", {
        headers: { Authorization: `Bearer ${token}` },
      }),
    ]);

    const kategoriData = await kategoriRes.json();
    const galeriData = await galeriRes.json();

    kategoriCount.textContent = kategoriData.length;
    galeriCount.textContent = galeriData.length;

    // Buat label kategori & jumlah galeri
    const kategoriNames = kategoriData.map(k => k.nama);
    const galeriCounts = kategoriData.map(k => galeriData.filter(g => g.kategori_id === k.id).length);

    // Buat line chart
    new Chart(ctx, {
      type: "line",
      data: {
        labels: kategoriNames,
        datasets: [
          {
            label: "Jumlah Galeri",
            data: galeriCounts,
            borderColor: "#36A2EB",
            backgroundColor: "rgba(54,162,235,0.2)",
            tension: 0.4,
            fill: true,
            borderWidth: 2,
            pointRadius: 4,
            pointBackgroundColor: "#36A2EB"
          }
        ]
      },
      options: {
        responsive: true,
        interaction: { intersect: false, mode: 'index' },
        plugins: {
          legend: { display: true },
          title: {
            display: true,
            text: "Statistik Kategori & Galeri Sekolah",
            font: { size: 16 }
          }
        },
        scales: {
          y: { beginAtZero: true, ticks: { stepSize: 1 } },
          x: { ticks: { autoSkip: false } }
        }
      }
    });

    // 🔹 Tampilkan semua galeri di bawah statistik
    if (galeriData.length > 0) {
      galleryGrid.innerHTML = "";
      galeriData.forEach(g => {
        const imgUrl = g.gambar ? `http://localhost:8000/storage/${g.gambar}` : "no-image.png";
        const item = document.createElement("div");
        item.classList.add("gallery-item");
        item.innerHTML = `
          <img src="${imgUrl}" alt="${g.judul}">
          <div class="gallery-info">
            <h4>${g.judul}</h4>
            <p>${g.kategori?.nama || "Tanpa Kategori"}</p>
          </div>
        `;
        galleryGrid.appendChild(item);
      });
    } else {
      galleryGrid.innerHTML = "<p>Belum ada galeri yang ditambahkan.</p>";
    }

  } catch (err) {
    console.error("Gagal memuat data:", err);
    galleryGrid.innerHTML = "<p>Gagal memuat data galeri.</p>";
  }

  // Sidebar toggle (mobile)
  document.querySelector(".menu-toggle").addEventListener("click", () => {
    document.querySelector(".sidebar").classList.toggle("active");
  });

  // Logout
  document.getElementById("logoutBtn").addEventListener("click", () => {
    localStorage.clear();
    window.location.href = "index.html";
  });
});

// =========================================================
// DOWNLOAD LAPORAN PDF
// =========================================================
document.getElementById("downloadReportBtn").addEventListener("click", () => {

  const pdf = new jsPDF();
  const dateNow = new Date().toLocaleString();

  pdf.setFontSize(18);
  pdf.text("Laporan Galeri Sekolah", 14, 20);

  pdf.setFontSize(12);
  pdf.text(`Tanggal: ${dateNow}`, 14, 30);

  pdf.setFontSize(14);
  pdf.text("Statistik:", 14, 45);

  pdf.setFontSize(12);
  pdf.text(`Total Kategori: ${document.getElementById("kategoriCount").innerText}`, 14, 55);
  pdf.text(`Total Galeri: ${document.getElementById("galeriCount").innerText}`, 14, 65);

  // Simpan PDF
  pdf.save("laporan-galeri.pdf");
});

