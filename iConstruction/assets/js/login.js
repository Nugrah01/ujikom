document.getElementById("loginForm").addEventListener("submit", async function(e) {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const errorMessage = document.getElementById("error-message");

    try {
        const response = await fetch("http://localhost:8000/api/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        if (response.ok) {
            // Simpan token di localStorage
            localStorage.setItem("token", data.token);
            localStorage.setItem("adminName", data.admin.name);

            alert("Login berhasil! Selamat datang " + data.admin.name);
            window.location.href = "index2.html"; // arahkan ke halaman admin
        } else {
            errorMessage.textContent = data.message || "Login gagal, coba lagi.";
        }
    } catch (error) {
        errorMessage.textContent = "Terjadi kesalahan koneksi.";
        console.error(error);
    }
});
