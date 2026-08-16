export type Movie = {
  adult: boolean;
  id: number;
  genreIds: number[];
  title: string;
  overview: string;
  originalLanguage: string;
  originalTitle: string;
  popularity: number;
  posterPath: string;
  releaseDate: string;
  softcore: boolean;
  video: boolean;
  voteAverage: number;
  voteCount: number;
};

export type Review = {
  author: string;
  authorDetails: AuthorDetails;
  content: string;
  createdAt: string;
  id: string;
  updatedAt: string;
  url: string;
};

export type AuthorDetails = {
  name: string;
  username: string;
  avatarPath: null;
  rating: number;
};

export type Genre = {
  id: number;
  name: string;
};

export type UserGuest = {
  guestSessionId: string;
  expiresAt: string;
};

// Задание с утилитными типами:
type MovieCard = Pick<
  Movie,
  "id" | "title" | "posterPath" | "voteAverage" | "voteCount" | "overview"
>;

type ReviewAuthor = Pick<Review, "author">;
