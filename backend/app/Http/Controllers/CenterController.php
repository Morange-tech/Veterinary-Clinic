<?php

namespace App\Http\Controllers;

use App\Models\Center;

class CenterController extends Controller
{
    public function index()
    {
        $centers = Center::all(['id', 'name', 'address', 'contact', 'email']);

        return response()->json(['data' => $centers]);
    }
}
