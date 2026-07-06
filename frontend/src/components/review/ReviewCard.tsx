interface ReviewCardProps {
  username: string;
  rating: number;
  review: string;
}

export default function ReviewCard({
  username,
  rating,
  review,
}: ReviewCardProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4">
      <div className="flex items-center justify-between">
        <h3 className="font-medium text-slate-900">
          {username}
        </h3>

        <span>{rating}/5</span>
      </div>

      <p className="mt-3 text-slate-600">
        {review}
      </p>
    </div>
  );
}