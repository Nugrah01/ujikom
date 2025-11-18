<!DOCTYPE html>
<html lang="id">

<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>@yield('title', 'SMKN 4 Bogor')</title>

    <!-- Google Fonts -->
    <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700&display=swap" rel="stylesheet">

    <!-- Vendor CSS -->
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">
    <link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.10.5/font/bootstrap-icons.css" rel="stylesheet">
    <link href="https://cdn.jsdelivr.net/npm/aos@2.3.4/dist/aos.css" rel="stylesheet">

    <!-- Main CSS -->
    <style>
        body {
            background-color: #ffffff;
            color: #000000;
            font-family: 'Roboto', sans-serif;
        }

        /* Navbar */
        header {
            background-color: #000000;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }

        header .logo h1,
        header nav a {
            color: #ffffff !important;
            font-weight: 600;
        }

        header nav a:hover,
        header nav a.active {
            color: #ff6600 !important;
        }

        .btn-getstarted {
            background-color: #ff6600;
            color: #fff;
            border-radius: 5px;
            padding: 6px 14px;
            font-weight: bold;
            text-decoration: none;
            transition: all 0.3s ease;
        }

        .btn-getstarted:hover {
            background-color: #e65c00;
            color: #fff;
            transform: scale(1.05);
        }

        /* Footer */
        footer {
            background-color: #000000;
            color: #fff;
            padding: 50px 0 20px 0;
        }

        footer a {
            color: #ff6600;
            transition: all 0.3s ease;
        }

        footer a:hover {
            color: #e65c00;
            text-decoration: underline;
        }

        .footer .social-links a {
            display: inline-block;
            margin-right: 10px;
            font-size: 1.2rem;
            transition: all 0.3s ease;
        }

        .footer .social-links a:hover {
            color: #e65c00;
            transform: scale(1.2);
        }

        /* Contact Form */
        .contact-form input,
        .contact-form textarea {
            border-radius: 10px;
            border: 1px solid #ccc;
            padding: 14px;
            margin-bottom: 15px;
            width: 100%;
            transition: all 0.3s ease;
        }

        .contact-form input:focus,
        .contact-form textarea:focus {
            outline: none;
            border-color: #ff6600;
            box-shadow: 0 0 12px rgba(255, 102, 0, 0.5);
            transform: scale(1.02);
        }

        .contact-form button {
            background-color: #ff6600;
            color: #fff;
            border: none;
            padding: 14px 20px;
            border-radius: 8px;
            cursor: pointer;
            transition: all 0.3s ease;
            font-weight: bold;
        }

        .contact-form button:hover {
            background-color: #e65c00;
            transform: scale(1.05);
        }

        .contact-info i {
            color: #ff6600;
            margin-right: 10px;
        }

        iframe {
            width: 100%;
            height: 400px;
            border-radius: 12px;
            border: none;
            transition: transform 0.3s ease;
        }

        iframe:hover {
            transform: scale(1.02);
        }
    </style>

    @stack('styles')
</head>

<body>
    <!-- Navbar -->
    <header class="header d-flex align-items-center fixed-top">
        <div class="container-fluid d-flex align-items-center justify-content-between">
                <h1 class="sitename">SMKN 4 BOGOR</h1>
            </a>
            <nav class="navmenu d-flex align-items-center">
                <ul class="d-flex list-unstyled mb-0">
                    <li class="me-3"><a href="{{ url('/') }}">Home</a></li>
                    <li class="me-3"><a href="#about">Tentang Kami</a></li>
                    <li class="me-3"><a href="#galeri">Galeri</a></li>
                    <li class="me-3"><a href="#guru">Guru</a></li>
                    <li><a href="{{ route('contact.show') }}" class="active">Kontak</a></li>
                </ul>
            </nav>
            <a href="{{ url('admin') }}" class="btn-getstarted d-none d-sm-block">Login Admin</a>
        </div>
    </header>

    <!-- Main Content -->
    <main style="margin-top:100px;">
        @yield('content')
    </main>

    <!-- Footer -->
    <footer>
        <div class="container">
            <div class="row gy-5">
                <div class="col-lg-4" data-aos="fade-up">
                    <div class="footer-brand">
                        <span class="sitename fs-4 fw-bold">SMKN 4 BOGOR</span>
                        <p>Menciptakan solusi digital dengan desain elegan dan inovatif.</p>
                        <div class="social-links mt-3">
                            <a href="#"><i class="bi bi-facebook"></i></a>
                            <a href="#"><i class="bi bi-instagram"></i></a>
                            <a href="#"><i class="bi bi-linkedin"></i></a>
                            <a href="#"><i class="bi bi-twitter"></i></a>
                            <a href="#"><i class="bi bi-dribbble"></i></a>
                        </div>
                    </div>
                </div>

                <div class="col-lg-6" data-aos="fade-up">
                    <div class="row">
                        <div class="col-6 col-md-4">
                            <h5 class="fw-bold">Perusahaan</h5>
                            <ul class="list-unstyled">
                                <li><a href="#">Tentang Kami</a></li>
                                <li><a href="#">Tim Kami</a></li>
                                <li><a href="#">Karier</a></li>
                                <li><a href="#">Berita</a></li>
                            </ul>
                        </div>
                        <div class="col-6 col-md-4">
                            <h5 class="fw-bold">Layanan</h5>
                            <ul class="list-unstyled">
                                <li><a href="#">Pengembangan Web</a></li>
                                <li><a href="#">Desain UI/UX</a></li>
                                <li><a href="#">Strategi Digital</a></li>
                                <li><a href="#">Branding</a></li>
                            </ul>
                        </div>
                        <div class="col-6 col-md-4">
                            <h5 class="fw-bold">Dukungan</h5>
                            <ul class="list-unstyled">
                                <li><a href="{{ route('contact.show') }}">Hubungi Kami</a></li>
                                <li><a href="#">Pusat Bantuan</a></li>
                                <li><a href="#">Kebijakan Privasi</a></li>
                                <li><a href="#">Syarat & Ketentuan</a></li>
                            </ul>
                        </div>
                    </div>
                </div>

                <div class="col-lg-2" data-aos="fade-up">
                    <h5 class="fw-bold">Hubungi Kami</h5>
                    <a href="{{ route('contact.show') }}" class="btn btn-outline text-white border-2 border-warning">Kontak Sekarang</a>
                </div>
            </div>

            <div class="footer-bottom mt-4 pt-3 border-top border-secondary text-center">
                <p class="mb-0">© SMKN 4 Bogor. Semua hak cipta dilindungi.</p>
            </div>
        </div>
    </footer>

    <!-- JS Vendor -->
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/aos@2.3.4/dist/aos.js"></script>
    <script>
        AOS.init({
            duration: 1000,
            once: true
        });
    </script>

    @stack('scripts')
</body>

</html>
