<?php
namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Kategori;

class KategoriSeeder extends Seeder
{
    public function run()
    {
        $kategori = ['Ekstrakurikuler','Kegiatan','Prestasi'];
        foreach($kategori as $k){
            Kategori::create(['nama'=>$k]);
        }
    }
}
