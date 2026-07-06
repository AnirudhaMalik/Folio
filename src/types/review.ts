export type CreateReviewParams = {
  userId: string;
  bookId: string;
  rating: number;
  comment?: string;
};

export type UpdateReviewParams = {
  userId: string;
  reviewId: string;
  rating?: number;
  comment?: string;
};

export type DeleteReviewParams = {
  userId: string;
  reviewId: string;
};
