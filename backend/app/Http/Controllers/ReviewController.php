<?php

namespace App\Http\Controllers;

use App\Models\Center;
use App\Models\Review;
use Illuminate\Http\Request;

class ReviewController extends Controller
{
    public function byClinic(Center $center)
    {
        $reviews = $center->reviews()->where('is_visible', true)->with('user')->latest()->get()->map(function (Review $review) {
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

    public function clinicIndex(Request $request)
    {
        $center = $request->user()->center()->firstOrFail();

        $reviews = $center->reviews()->with('user')->latest()->get()->map(fn (Review $review) => $this->formatForClinic($review));

        return response()->json(['data' => $reviews]);
    }

    public function clinicShow(Request $request, Review $review)
    {
        $this->authorizeClinicReview($request, $review);

        return response()->json(['data' => $this->formatForClinic($review->load('user'))]);
    }

    public function hide(Request $request, Review $review)
    {
        $this->authorizeClinicReview($request, $review);

        $review->update(['is_visible' => false]);

        return response()->json(['data' => $this->formatForClinic($review->load('user'))]);
    }

    public function unhide(Request $request, Review $review)
    {
        $this->authorizeClinicReview($request, $review);

        $review->update(['is_visible' => true]);

        return response()->json(['data' => $this->formatForClinic($review->load('user'))]);
    }

    public function destroy(Request $request, Review $review)
    {
        $this->authorizeClinicReview($request, $review);

        $review->delete();

        return response()->json(['data' => ['message' => 'Review deleted.']]);
    }

    private function formatForClinic(Review $review): array
    {
        return [
            'id' => $review->id,
            'customer_name' => $review->user->full_name,
            'rating' => $review->rating,
            'comment' => $review->comment,
            'created_at' => $review->created_at,
            'is_visible' => $review->is_visible,
        ];
    }

    private function authorizeClinicReview(Request $request, Review $review): void
    {
        $centerIds = $request->user()->center->pluck('id');

        abort_unless($centerIds->contains($review->center_id), 403, 'Forbidden');
    }
}
