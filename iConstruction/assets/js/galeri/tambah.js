document.addEventListener("DOMContentLoaded", function () {
    const formGaleri = document.getElementById("formGaleri");
    const preview = document.getElementById("previewImage");
    const token = localStorage.getItem("token");

    if (!token) {
        alert("Silakan login terlebih dahulu!");
        window.location.href = "login.html";
        return;
    }

    // Preview gambar
    document.getElementById("gambar").addEventListener("change", function (event) {
        const file = event.target.files[0];
        if (file) {
            preview.src = URL.createObjectURL(file);
            preview.style.display = "block";
        } else {
            preview.style.display = "none";
        }
    });

    // Submit form
    formGaleri.addEventListener("submit", function (e) {
        e.preventDefault();

        let formData = new FormData();
        formData.append("judul", document.getElementById("judul").value);
        formData.append("kategori", document.getElementById("kategori").value);
        formData.append("deskripsi", document.getElementById("deskripsi").value);
        formData.append("gambar", document.getElementById("gambar").files[0]);

        fetch("http://localhost:8000/api/galeri", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${token}`,
                "Accept": "application/json"
            },
            body: formData
        })
        .then(response => response.json())
        .then(result => {
            if (result.id) {
                alert("Galeri berhasil ditambahkan!");
                window.location.href = "index.html"; // Kembali ke dashboard
            } else {
                alert("Gagal menambahkan galeri: " + JSON.stringify(result));
            }
        })
        .catch(error => {
            console.error("Error:", error);
            alert("Terjadi kesalahan saat mengirim data.");
        });
    });
});
