<?php
namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Admin;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Auth;

class AuthController extends Controller
{

    public function me(Request $request)
    {
        return response()->json([
            'success' => true,
            'admin' => $request->user()
        ]);
    }
    
    public function register(Request $request)
    {
        $request->validate([
            'name'=>'required',
            'email'=>'required|email|unique:admins',
            'password'=>'required|min:6',
            'photo' => 'nullable|image|mimes:jpg,jpeg,png|max:2048'
        ]);

        $photo = null;

        if ($request->hasFile('photo')) {
            $photo = $request->file('photo')->store('admins', 'public');
        }

        $admin = Admin::create([
            'name'=>$request->name,
            'email'=>$request->email,
            'password'=>Hash::make($request->password),
            'photo'=>$photo, // simpan lokasi foto
        ]);

        $token = $admin->createToken('token')->plainTextToken;

        return response()->json(['admin'=>$admin, 'token'=>$token]);
    }

    public function login(Request $request)
    {
        $admin = Admin::where('email', $request->email)->first();

        if (!$admin || !Hash::check($request->password, $admin->password)) {
            return response()->json(['message'=>'Invalid login'], 401);
        }

        $token = $admin->createToken('token')->plainTextToken;

        return response()->json(['admin'=>$admin, 'token'=>$token]);
    }

    public function logout(Request $request)
    {
        $request->user()->tokens()->delete();
        return response()->json(['message'=>'Logged out']);
    }

public function update(Request $request)
{
    $admin = $request->user(); // admin yang sedang login

    $request->validate([
        'name' => 'sometimes|required|string|max:255',
        'email' => 'sometimes|required|email|unique:admins,email,' . $admin->id, 
        'password' => 'nullable|min:6',
        'photo' => 'nullable|image|mimes:jpg,jpeg,png|max:2048'
    ]);

    // Update foto jika ada upload baru
    if ($request->hasFile('photo')) {

        // Hapus foto lama jika ada dan file memang ada di storage
        if ($admin->photo && \Storage::disk('public')->exists($admin->photo)) {
            \Storage::disk('public')->delete($admin->photo);
        }

        // Simpan foto baru
        $admin->photo = $request->file('photo')->store('admins', 'public');
    }

    // Update data lainnya
    if ($request->filled('name')) {
        $admin->name = $request->name;
    }

    if ($request->filled('email')) {
        $admin->email = $request->email;
    }

    if ($request->filled('password')) {
        $admin->password = \Hash::make($request->password);
    }

    $admin->save();

    // Tambahkan URL foto
    $admin->photo_url = $admin->photo ? asset('storage/' . $admin->photo) : null;

    return response()->json([
        'message' => 'Profil admin berhasil diperbarui',
        'admin' => $admin
    ]);
}
}