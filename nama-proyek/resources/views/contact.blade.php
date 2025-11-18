<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Kontak - SMKN 4 Bogor</title>
    <link href="assets/img/logo.jpg" rel="icon">
    <link href="assets/img/logo.jpg" rel="apple-touch-icon">

    <!-- Bootstrap & Icon -->
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">
    <link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.10.5/font/bootstrap-icons.css" rel="stylesheet">
    <link href="https://cdn.jsdelivr.net/npm/aos@2.3.4/dist/aos.css" rel="stylesheet">

    <style>
        body { background: #fff; color: #000; font-family: 'Roboto', sans-serif; }
        .text-orange { color: #ff6600; }
        .contact-form input, .contact-form textarea {
            border-radius: 8px; border: 1px solid #ddd; padding: 12px; margin-bottom: 15px; width: 100%; transition: all 0.3s;
        }
        .contact-form input:focus, .contact-form textarea:focus {
            outline: none; border-color: #ff6600; box-shadow: 0 0 15px rgba(255,102,0,0.3); transform: scale(1.02);
        }
        .contact-form button {
            background: #ff6600; color: #fff; border: none; padding: 14px 25px; border-radius: 8px; cursor: pointer; font-weight: 600; width: 100%; transition: 0.3s;
        }
        .contact-form button:hover { background: #e65c00; transform: scale(1.05); }
        .contact-info i { color: #ff6600; margin-right: 8px; font-size: 1.2rem; }
        iframe { width: 100%; height: 400px; border-radius: 12px; border: none; transition: transform 0.3s; }
        iframe:hover { transform: scale(1.02); }
        header, footer { background: #000; color: #fff; }
        header a, footer a { color: #ff6600; text-decoration: none; }
    </style>
</head>
<body>

<!-- Navbar -->
<header class="p-3">
    <div class="container d-flex justify-content-between align-items-center">
        <h1 class="h4 text-white">SMKN 4 BOGOR</h1>
        <nav>
            <a href="" class="me-3 text-white">Home</a>
            <a href="contact" class="text-orange">Kontak</a>
        </nav>
    </div>
</header>

<!-- Contact Section -->
<div class="container py-5">
    <div class="row gy-5">
        <div class="col-lg-6" data-aos="fade-right">
            <div class="card shadow-sm p-4 border-0">
                <h2 class="mb-4 text-orange">Kirim Pesan</h2>
                <form action="{{ route('contact.send') }}" method="POST" class="contact-form">
                    @csrf
                    <input type="text" name="name" placeholder="Nama Lengkap" required>
                    <input type="email" name="email" placeholder="Email" required>
                    <input type="text" name="subject" placeholder="Subjek" required>
                    <textarea name="message" rows="6" placeholder="Pesan Anda" required></textarea>
                    <button type="submit">Kirim Pesan</button>
                </form>
                <div class="mt-4 contact-info" data-aos="fade-up">
                    <p><i class="bi bi-envelope-fill"></i> info@sekolahku.sch.id</p>
                    <p><i class="bi bi-telephone-fill"></i> +62 812 3456 7890</p>
                    <p><i class="bi bi-geo-alt-fill"></i> Jl. Raya Tajur, Kp. Buntar RT.02/RW.08, Kel. Muara sari, Kec. Bogor Selatan, RT.03/RW.08, Muarasari, Kec. Bogor Sel., Kota Bogor, Jawa Barat 16137</p>
                </div>
            </div>

        </div>
        <div class="col-lg-6" data-aos="fade-left">
            <h2 class="mb-4 text-orange">Lokasi Kami</h2>
            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3963.0498825216855!2d106.82211897403128!3d-6.640728064915653!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69c8b16ee07ef5%3A0x14ab253dd267de49!2sSMKN%204%20Bogor!5e0!3m2!1sen!2sid!4v1759968474810!5m2!1sen!2sid" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
        </div>
    </div>
</div>

<!-- Footer -->
<footer class="p-4 mt-5 text-center">
    &copy; 2025 SMKN 4 BOGOR. Semua hak cipta dilindungi.
</footer>

<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/aos@2.3.4/dist/aos.js"></script>
<script>
AOS.init({ duration: 1000, once: true });
</script>
</body>
</html>
