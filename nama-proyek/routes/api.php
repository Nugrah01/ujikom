    <?php

    use Illuminate\Http\Request;
    use Illuminate\Support\Facades\Route;
    use App\Http\Controllers\Api\AuthController;
    use App\Http\Controllers\Api\GaleriController;
    use App\Http\Controllers\Api\KategoriController;

    // ===========================
    // 🔐 AUTH
    // ===========================
    Route::post('/register', [AuthController::class, 'register']);
    Route::post('/login', [AuthController::class, 'login']);

    // ===========================
    // 🌍 PUBLIC (Guest, tanpa token)
    // ===========================
    // Galeri publik
    Route::get('/galeri', [GaleriController::class, 'index']);
    Route::get('/galeri/{id}', [GaleriController::class, 'show']);

    // Kategori publik
    Route::get('/kategori', [KategoriController::class, 'index']);
    Route::get('/kategori/{id}', [KategoriController::class, 'show']);

    // ===========================
    // 🔒 ADMIN (dengan token Sanctum)
    // ===========================
    Route::middleware('auth:sanctum')->group(function () {
        // CRUD Galeri & Kategori (khusus admin)
        Route::post('/galeri', [GaleriController::class, 'store']);
        Route::put('/galeri/{galeri}', [GaleriController::class, 'update']);
        Route::delete('/galeri/{id}', [GaleriController::class, 'destroy']);

        Route::post('/kategori', [KategoriController::class, 'store']);
        Route::put('/kategori/{id}', [KategoriController::class, 'update']);
        Route::delete('/kategori/{id}', [KategoriController::class, 'destroy']);

        // Profil admin
        Route::get('/user', [AuthController::class, 'me']);
        Route::post('/logout', [AuthController::class, 'logout']);
    });
