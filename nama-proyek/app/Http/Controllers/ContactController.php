<?php

namespace App\Http\Controllers;
use Illuminate\Support\Facades\Mail;
use Illuminate\Http\Request;

class ContactController extends Controller
{
    public function show()
    {
        return view('contact');
    }
public function send(Request $request)
{
    $data = $request->validate([
        'name' => 'required|string|max:255',
        'email' => 'required|email|max:255',
        'subject' => 'required|string|max:255',
        'message' => 'required|string',
    ]);

    Mail::send([], [], function ($message) use ($data) {
    $message->to('nugrahcandraw@gmail.com') // email tujuan
            ->subject($data['subject'])
            ->from($data['email'], $data['name'])
            ->text(
                "Nama: {$data['name']}\n" .
                "Email: {$data['email']}\n" .
                "Pesan:\n{$data['message']}"
            );
});


    return back()->with('success', 'Pesan berhasil dikirim!');
}
}