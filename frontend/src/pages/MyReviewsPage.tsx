import MyReviewCard from "../components/review/MyReviewCard";
import { useMyReviews } from "../hooks/useMyReviews";

export default function MyReviewsPage() {
  const reviewsQuery = useMyReviews();

  if (reviewsQuery.isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-slate-900">My Reviews</h1>

      <p className="text-slate-500">Manage all the reviews you've written.</p>

      {reviewsQuery.data?.reviews.map((review) => (
        <MyReviewCard key={review.id} review={review} />
      ))}
    </div>
  );
}
