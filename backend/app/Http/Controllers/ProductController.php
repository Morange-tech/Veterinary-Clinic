<?php

namespace App\Http\Controllers;

use App\Models\Product;
use App\Models\ProductCategory;
use Illuminate\Http\Request;

class ProductController extends Controller
{
    public function index(Request $request)
    {
        $query = Product::query();

        if ($request->filled('category_id')) {
            $query->where('category_id', $request->query('category_id'));
        }

        if ($request->filled('search')) {
            $query->where('name', 'like', '%'.$request->query('search').'%');
        }

        return response()->json(['data' => $query->get()]);
    }

    public function show(Product $product)
    {
        return response()->json(['data' => $product]);
    }

    public function categories()
    {
        return response()->json(['data' => ProductCategory::all()]);
    }
}
