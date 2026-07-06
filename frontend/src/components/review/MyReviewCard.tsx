import type { Review } from "../../api/review";

interface MyReviewCardProps {
  review: Review;
}
export default function MyReviewCard({ review }: MyReviewCardProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex gap-4">
        {review.book?.coverImageUrl ? (
          <img
            src={review.book.coverImageUrl}
            alt={review.book.title}
            className="h-24 w-16 rounded-lg object-cover"
          />
        ) : (
          <div className="h-24 w-16 rounded-lg bg-slate-200" />
        )}

        <div className="flex-1">
          <h3 className="font-semibold text-slate-900">{review.book?.title}</h3>

          <p className="text-sm text-slate-500">{review.book?.author}</p>

          <p className="mt-2 text-amber-500">{"★".repeat(review.rating)}</p>

          <p className="mt-3 text-slate-600">{review.comment}</p>

          <p className="mt-4 text-sm text-slate-400">
            Reviewed on {new Date(review.createdAt).toLocaleDateString()}
          </p>
        </div>
      </div>
    </div>
  );
}
