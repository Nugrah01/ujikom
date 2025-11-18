<?php
namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Kategori;
use Illuminate\Http\Request;

class KategoriController extends Controller
{
    public function index()
    {
        return Kategori::all();
    }

    public function store(Request $request)
    {
        $request->validate(['nama'=>'required']);
        return Kategori::create($request->all());
    }


public function destroy($id)
{
    $kategori = Kategori::find($id);

    if (!$kategori) {
        return response()->json(['message' => 'Kategori tidak ditemukan'], 404);
    }

    $kategori->delete();

    return response()->json(['message' => 'Kategori berhasil dihapus']);
}
}