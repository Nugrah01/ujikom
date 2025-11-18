<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Galeri;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class GaleriController extends Controller
{
    public function index()
    {
        $galeri = Galeri::with('kategori')->get()->map(function ($item) {
            // tambahkan field gambar_url otomatis
            $item->gambar_url = $item->gambar ? asset('storage/' . $item->gambar) : null;
            return $item;
        });

        return response()->json($galeri);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'judul' => 'required|string|max:255',
            'kategori_id' => 'required|exists:kategoris,id',
            'deskripsi' => 'nullable|string',
            'gambar' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048',
        ]);

        $path = null;
        if ($request->hasFile('gambar')) {
            $path = $request->file('gambar')->store('galeri', 'public');
        }

        $galeri = Galeri::create([
            'judul' => $validated['judul'],
            'kategori_id' => $validated['kategori_id'],
            'deskripsi' => $validated['deskripsi'] ?? null,
            'gambar' => $path,
        ]);

        $galeri->gambar_url = $path ? asset('storage/' . $path) : null;

        return response()->json([
            'success' => true,
            'message' => 'Galeri berhasil ditambahkan',
            'data' => $galeri
        ], 201);
    }

    public function update(Request $request, Galeri $galeri)
    {
        $request->validate([
            'judul' => 'sometimes|required',
            'kategori_id' => 'sometimes|required|exists:kategoris,id',
            'deskripsi' => 'nullable',
            'gambar' => 'nullable|image|max:2048'
        ]);

        if ($request->hasFile('gambar')) {
            if ($galeri->gambar && Storage::disk('public')->exists($galeri->gambar)) {
                Storage::disk('public')->delete($galeri->gambar);
            }
            $galeri->gambar = $request->file('gambar')->store('galeri', 'public');
        }

        $galeri->update($request->only(['judul', 'kategori_id', 'deskripsi', 'gambar']));

        $galeri->gambar_url = $galeri->gambar ? asset('storage/' . $galeri->gambar) : null;

        return response()->json([
            'message' => 'Galeri berhasil diupdate',
            'data' => $galeri
        ]);
    }

    public function destroy($id)
    {
        $galeri = Galeri::findOrFail($id);

        if ($galeri->gambar && Storage::disk('public')->exists($galeri->gambar)) {
            Storage::disk('public')->delete($galeri->gambar);
        }

        $galeri->delete();

        return response()->json([
            'message' => 'Galeri berhasil dihapus'
        ]);
    }


public function show($id)
{
    $galeri = Galeri::with('kategori')->findOrFail($id);
    $galeri->gambar_url = $galeri->gambar ? asset('storage/' . $galeri->gambar) : null;

    return response()->json($galeri);
}

public function edit($id)
{
    // sama dengan show
    $galeri = Galeri::with('kategori')->findOrFail($id);
    $galeri->gambar_url = $galeri->gambar ? asset('storage/' . $galeri->gambar) : null;

    return response()->json($galeri);
}

}