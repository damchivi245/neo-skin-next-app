"use client";
import { useCreateReview } from "@/hooks/useReviewQuery";
import { TextareaAutosize, Rating } from "@mui/material";
import { useState } from "react";

export default function ReviewForm({ productId }: { productId: string }) {
  const [rating, setRating] = useState<number | null>(5);
  const [comment, setComment] = useState("");

  const { mutate, isPending } = useCreateReview();

  const submitReview = () => {
    if (!rating || !comment.trim()) return;

    mutate(
      { rating, comment, productId },
      {
        onSuccess: () => {
          setComment("");
          setRating(5);
        },
      }
    );
  };

  return (
    <div className="w-full space-y-1 font-oxygen">
      <div className="flex items-center justify-start gap-1">
        <p className="mb-1 text-sm font-medium">Rating:</p>
        <Rating
          name="product-rating"
          value={rating}
          onChange={(_, newValue) => setRating(newValue)}
        />
      </div>

      <TextareaAutosize
        aria-label="review input"
        minRows={3}
        placeholder="Your review..."
        style={{
          width: "100%",
          padding: "8px",
          border: "1px solid #ccc",
          borderRadius: "6px",
          fontSize: "14px",
          resize: "vertical",
        }}
        value={comment}
        onChange={(e) => setComment(e.target.value)}
      />

      <button
        onClick={submitReview}
        disabled={isPending}
        className="px-4 py-2 text-white rounded bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50"
      >
        {isPending ? "Submitting..." : "Submit Review"}
      </button>
    </div>
  );
}
