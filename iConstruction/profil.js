document.addEventListener("DOMContentLoaded", async () => {
  const token = localStorage.getItem("token");

  const nameEl = document.getElementById("adminName");
  const emailEl = document.getElementById("adminEmail");
  const photoEl = document.getElementById("adminPhoto");

  if (!token) {
    alert("Silakan login terlebih dahulu!");
    window.location.href = "admin.html";
    return;
  }

  try {
    const response = await fetch("http://127.0.0.1:8000/api/user", {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
      },
    });

    const data = await response.json();
    console.log(data);

    if (data.success && data.admin) {
      nameEl.textContent = data.admin.name;
      emailEl.textContent = data.admin.email;

      // Foto admin
      photoEl.src = data.admin.photo_url
        ? data.admin.photo_url
        : "assets/img/default-user.png";
    } else {
      nameEl.textContent = "Tidak diketahui";
      emailEl.textContent = "-";
      photoEl.src = "assets/img/default-user.png";
    }

  } catch (error) {
    console.error("Error:", error);
    alert("Gagal memuat profil admin!");
  }

  // Sidebar toggle
  document.querySelector(".menu-toggle").addEventListener("click", () => {
    document.querySelector(".sidebar").classList.toggle("active");
  });

  // Logout
  document.getElementById("logoutBtn").addEventListener("click", logout);
  document.getElementById("logoutBtn2").addEventListener("click", logout);

  function logout() {
    localStorage.removeItem("token");
    window.location.href = "index.html";
  }
});
