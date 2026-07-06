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

    public function related(Product $product)
    {
        $related = Product::where('category_id', $product->category_id)
            ->where('id', '!=', $product->id)
            ->limit(8)
            ->get();

        return response()->json(['data' => $related]);
    }

    public function categories()
    {
        return response()->json(['data' => ProductCategory::all()]);
    }

    public function clinicIndex()
    {
        $products = Product::with('category')->latest()->get()->map(fn (Product $product) => $this->formatForClinic($product));

        return response()->json(['data' => $products]);
    }

    public function clinicStore(Request $request)
    {
        $validated = $this->validateClinicProduct($request);

        $product = Product::create($this->prepareForSave($validated));

        return response()->json(['data' => $this->formatForClinic($product->load('category'))], 201);
    }

    public function clinicUpdate(Request $request, Product $product)
    {
        $validated = $this->validateClinicProduct($request, true);

        $product->update($this->prepareForSave($validated));

        return response()->json(['data' => $this->formatForClinic($product->load('category'))]);
    }

    public function clinicDestroy(Product $product)
    {
        $product->delete();

        return response()->json(['data' => ['message' => 'Product deleted.']]);
    }

    private function validateClinicProduct(Request $request, bool $partial = false): array
    {
        $rule = $partial ? 'sometimes' : 'required';

        return $request->validate([
            'name' => [$rule, 'string', 'max:255'],
            'category' => [$rule, 'string', 'max:255'],
            'price' => [$rule, 'numeric', 'min:0'],
            'stock' => [$rule, 'integer', 'min:0'],
            'image_url' => ['nullable', 'string', 'max:2048'],
            'description' => ['nullable', 'string'],
            'is_active' => ['nullable', 'boolean'],
        ]);
    }

    private function prepareForSave(array $validated): array
    {
        if (array_key_exists('category', $validated)) {
            $category = ProductCategory::firstOrCreate(['name' => $validated['category']]);
            $validated['category_id'] = $category->id;
            unset($validated['category']);
        }

        if (array_key_exists('image_url', $validated)) {
            $validated['image'] = $validated['image_url'];
            unset($validated['image_url']);
        }

        return $validated;
    }

    private function formatForClinic(Product $product): array
    {
        return [
            'id' => $product->id,
            'name' => $product->name,
            'category' => $product->category->name ?? null,
            'price' => $product->price,
            'stock' => $product->stock,
            'image_url' => $product->image,
            'description' => $product->description,
            'is_active' => $product->is_active,
        ];
    }
}
