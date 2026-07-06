import { useParams } from "react-router-dom";
import { useUserBook } from "../hooks/useUserBook";
import { useEffect, useState } from "react";
import { useUpdateUserBook } from "../hooks/useUpdateUserBook";
import { useBookReviews } from "../hooks/useBookReviews";
import { useCreateReview } from "../hooks/useCreateReview";
import StarRating from "../components/review/StarRating";
import BookHero from "../components/books/BookHero";
import BookDetailsCard from "../components/books/BookDetailsCard";
import UpdateProgressCard from "../components/books/UpdateProgressCard";
import { useMe } from "../hooks/useMe";
import { useUpdateReview } from "../hooks/useUpdateReview";
import { useDeleteReview } from "../hooks/useDeleteReview";

export default function BookDetailsPage() {
  const { bookId } = useParams();
  const { data: me } = useMe();

  const updateReviewMutation = useUpdateReview(bookId!);

  const deleteReviewMutation = useDeleteReview(bookId!);

  const [isEditingReview, setIsEditingReview] = useState(false);

  const { data: userBook, isLoading } = useUserBook(bookId!);
  const reviewsQuery = useBookReviews(bookId!);
  const createReviewMutation = useCreateReview();

  const [currentPage, setCurrentPage] = useState(0);
  const [readStatus, setReadStatus] = useState("");
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const updateMutation = useUpdateUserBook();

  const handleReviewSubmit = () => {
    if (!userBook) return;

    createReviewMutation.mutate({
      bookId: userBook.book.id,
      rating,
      comment,
    });

    setRating(5);
    setComment("");
  };
  useEffect(() => {
    if (userBook) {
      setCurrentPage(userBook.currentPage);
      setReadStatus(userBook.readStatus);
    }
  }, [userBook]);

  if (isLoading || !userBook) {
    return (
      <div className="space-y-6">
        <div className="h-12 w-48 animate-pulse rounded-xl bg-slate-200" />

        <div className="rounded-3xl bg-white p-6 shadow-sm">
          <div className="flex gap-6">
            <div className="h-72 w-48 animate-pulse rounded-2xl bg-slate-200" />

            <div className="flex-1 space-y-4">
              <div className="h-10 w-3/4 animate-pulse rounded bg-slate-200" />

              <div className="h-6 w-1/2 animate-pulse rounded bg-slate-200" />

              <div className="h-32 animate-pulse rounded bg-slate-200" />
            </div>
          </div>
        </div>

        <div className="h-48 animate-pulse rounded-3xl bg-slate-200" />
      </div>
    );
  }

  // const progress =
  //   userBook.book.pageCount && userBook.book.pageCount > 0
  //     ? Math.round((userBook.currentPage / userBook.book.pageCount) * 100)
  //     : 0;

  const myReview = reviewsQuery.data?.reviews.find(
    (review) => review.userId === me?.user?.id,
  );

  const communityReviews =
    reviewsQuery.data?.reviews.filter(
      (review) => review.userId !== me?.user?.id,
    ) ?? [];
  return (
    <div className="space-y-8">
      <BookHero
        title={userBook.book.title}
        author={userBook.book.author}
        coverImageUrl={userBook.book.coverImageUrl ?? undefined}
        readStatus={userBook.readStatus}
        currentPage={userBook.currentPage}
        pageCount={userBook.book.pageCount ?? 0}
      />

      <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-lg font-semibold text-slate-900">
              About This Book
            </h2>

            <div
              className="prose max-w-none text-slate-600"
              dangerouslySetInnerHTML={{
                __html:
                  userBook.book.description ||
                  "<p>No description available.</p>",
              }}
            />
          </div>

          <section>
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xl font-semibold text-slate-900">
                Community Reviews
              </h2>

              <span className="text-sm text-slate-500">
                {communityReviews.length} reviews
              </span>
            </div>

            {communityReviews.length === 0 && (
              <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
                <p className="font-medium text-slate-900">
                  No community reviews yet
                </p>

                <p className="mt-2 text-sm text-slate-500">
                  Be the first reader to review this book.
                </p>
              </div>
            )}

            <div className="space-y-4">
              {communityReviews.map((review) => (
                <div
                  key={review.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 font-semibold text-indigo-600">
                        {review.user?.username?.charAt(0).toUpperCase()}
                      </div>

                      <div>
                        <h3 className="font-semibold text-slate-900">
                          {review.user?.username}
                        </h3>

                        <p className="text-sm text-slate-500">
                          {new Date(review.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>

                    <StarRating value={review.rating} readonly />
                  </div>

                  {review.comment && (
                    <p className="mt-4 leading-relaxed text-slate-700">
                      {review.comment}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>

          {userBook.readStatus === "COMPLETED" && (
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="mb-5 text-xl font-semibold">Your Review</h2>

              {!myReview ? (
                <div className="space-y-5">
                  <StarRating value={rating} onChange={setRating} />

                  <textarea
                    rows={5}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Share your thoughts..."
                    className="w-full rounded-xl border border-slate-300 p-3"
                  />

                  <button
                    onClick={handleReviewSubmit}
                    disabled={createReviewMutation.isPending}
                    className="rounded-xl bg-indigo-600 px-5 py-3 text-white disabled:cursor-not-allowed disabled:opacity-50 hover:cursor-pointer hover:bg-indigo-700"
                  >
                    {createReviewMutation.isPending
                      ? "Submitting..."
                      : "Submit Review"}
                  </button>
                </div>
              ) : (
                <div>
                  {!isEditingReview ? (
                    <>
                      <StarRating value={myReview.rating} readonly />

                      <p className="mt-4 text-slate-700">{myReview.comment}</p>

                      <div className="mt-5 flex gap-3">
                        <button
                          onClick={() => {
                            setRating(myReview.rating);
                            setComment(myReview.comment ?? "");
                            setIsEditingReview(true);
                          }}
                          className="rounded-xl border border-slate-300 px-4 py-2"
                        >
                          Edit
                        </button>

                        <button
                          disabled={deleteReviewMutation.isPending}
                          onClick={() =>
                            deleteReviewMutation.mutate(myReview.id)
                          }
                          className="rounded-xl bg-red-600 px-4 py-2 text-white disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          {deleteReviewMutation.isPending ? (
                            <div className="flex items-center gap-2">
                              <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                              Deleting...
                            </div>
                          ) : (
                            "Delete Review"
                          )}
                        </button>
                      </div>
                    </>
                  ) : (
                    <div className="space-y-4">
                      <StarRating value={rating} onChange={setRating} />

                      <textarea
                        rows={5}
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        className="w-full rounded-xl border border-slate-300 p-3"
                      />

                      <div className="flex gap-3">
                        <button
                          disabled={updateReviewMutation.isPending}
                          onClick={() =>
                            updateReviewMutation.mutate(
                              {
                                reviewId: myReview.id,
                                rating,
                                comment,
                              },
                              {
                                onSuccess: () => setIsEditingReview(false),
                              },
                            )
                          }
                          className="rounded-xl bg-indigo-600 px-4 py-2 text-white disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          {updateReviewMutation.isPending ? (
                            <div className="flex items-center gap-2">
                              <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                              Saving...
                            </div>
                          ) : (
                            "Save Changes"
                          )}
                        </button>

                        <button
                          onClick={() => setIsEditingReview(false)}
                          className="rounded-xl border border-slate-300 px-4 py-2"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </section>
          )}
        </div>

        <div className="space-y-6">
          <BookDetailsCard
            pageCount={userBook.book.pageCount ?? 0}
            publishedYear={userBook.book.publishedYear}
            categories={userBook.book.categories}
          />
          <UpdateProgressCard
            readStatus={readStatus}
            currentPage={currentPage}
            setReadStatus={setReadStatus}
            setCurrentPage={setCurrentPage}
            isSaving={updateMutation.isPending}
            onSave={() =>
              updateMutation.mutate({
                bookId: userBook.book.id,
                data: {
                  readStatus,
                  currentPage,
                },
              })
            }
          />
        </div>
      </div>
    </div>
  );
}
