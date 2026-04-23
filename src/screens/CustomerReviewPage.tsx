import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";
import API, { CUSTOMER_PATH } from "../common/API";

export default function CustomerReviewPage() {
  const [params] = useSearchParams();

  const orderId = params.get("orderId");

  const [submitted, setSubmitted] = useState(false);
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [comment, setComment] = useState("");

  const handleSubmit = async () => {
    try {
      await API("POST", CUSTOMER_PATH.SubmitReview, {
        orderId,
        rating,
        comment,
        
      });

      setSubmitted(true);
    } catch (err: any) {
      alert(err?.message || "Failed to submit");
    }
  };

  if (!orderId) {
    return (
      <div className="flex items-center justify-center h-screen text-red-500">
        ❌ Invalid review link
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="flex items-center justify-center h-screen text-green-600 text-xl">
        ✅ Thank you for your feedback!
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="bg-white w-full max-w-md p-6 rounded-2xl shadow-xl">
        
        <h2 className="text-xl font-bold text-center mb-2">
          Rate Your Experience
        </h2>

        <p className="text-center text-gray-500 text-sm mb-6">
          Your feedback helps us improve 🙌
        </p>

        {/* ⭐ STARS */}
        <div className="flex justify-center gap-2 mb-6">
          {[1, 2, 3, 4, 5].map((star) => (
            <span
              key={star}
              onClick={() => setRating(star)}
              onMouseEnter={() => setHover(star)}
              onMouseLeave={() => setHover(0)}
              className={`text-3xl cursor-pointer ${
                (hover || rating) >= star
                  ? "text-yellow-400"
                  : "text-gray-300"
              }`}
            >
              ★
            </span>
          ))}
        </div>

        {/* COMMENT */}
        <textarea
          placeholder="Write your feedback..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          className="w-full border rounded-lg p-3 mb-4"
        />

        {/* BUTTON */}
        <button
          onClick={handleSubmit}
          disabled={!rating}
          className={`w-full py-2 rounded-lg text-white ${
            rating ? "bg-green-600" : "bg-gray-400"
          }`}
        >
          Submit Review
        </button>
      </div>
    </div>
  );
}