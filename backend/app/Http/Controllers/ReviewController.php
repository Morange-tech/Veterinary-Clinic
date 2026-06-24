<?php

namespace App\Http\Controllers;

use App\Models\Center;
use App\Models\Review;
use Illuminate\Http\Request;

class ReviewController extends Controller
{
    public function byClinic(Center $center)
    {
        $reviews = $center->reviews()->with('user')->latest()->get()->map(function (Review $review) {
            return [
                'id' => $review->id,
                'author' => $review->user->full_name,
                'rating' => $review->rating,
                'comment' => $review->comment,
            ];
        });

        return response()->json(['data' => $reviews]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'center_id' => ['required', 'exists:centers,id'],
            'rating' => ['required', 'integer', 'min:1', 'max:5'],
            'comment' => ['required', 'string'],
        ]);

        $review = $request->user()->reviews()->create($validated);

        return response()->json(['data' => $review], 201);
    }
}
