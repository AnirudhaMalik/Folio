import { api } from "../lib/axios";

export interface ReviewUser {
  id: string;
  username: string;
  avatarUrl: string | null;
}

export interface ReviewBook {
  id: string;
  title: string;
  author: string;
  coverImageUrl: string | null;
}

export interface Review {
  id: string;
  rating: number;
  comment: string | null;

  userId: string;
  bookId: string;

  createdAt: string;
  updatedAt: string;

  user?: ReviewUser;
  book?: ReviewBook;
}

export interface PaginatedReviewsResponse {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  reviews: Review[];
}

export interface CreateReviewPayload {
  bookId: string;
  rating: number;
  comment?: string;
}

export interface UpdateReviewPayload {
  reviewId: string;
  rating?: number;
  comment?: string;
}

export const createReview = async (payload: CreateReviewPayload) => {
  const { data } = await api.post("/reviews", payload);

  return data;
};

export const getBookReviews = async (
  bookId: string,
  page = 1,
  limit = 10,
): Promise<PaginatedReviewsResponse> => {
  const { data } = await api.get(`/reviews/book/${bookId}`, {
    params: {
      page,
      limit,
    },
  });

  return data;
};

export const getMyReviews = async (
  page = 1,
  limit = 10,
): Promise<PaginatedReviewsResponse> => {
  const { data } = await api.get("/reviews/me", {
    params: {
      page,
      limit,
    },
  });

  return data;
};

export const updateReview = async ({
  reviewId,
  ...payload
}: UpdateReviewPayload) => {
  const { data } = await api.patch(`/reviews/${reviewId}`, payload);

  return data;
};

export const deleteReview = async (reviewId: string) => {
  const { data } = await api.delete(`/reviews/${reviewId}`);

  return data;
};
