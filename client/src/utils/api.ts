import type { Book } from "../types/book";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

export interface FetchBooksParams {
  languageRegion: string;
  seed: string;
  avgLikes: number;
  avgReviews: number;
  page: number;
  limit: number;
}

export const fetchBooks = async ({
  languageRegion,
  seed,
  avgLikes,
  avgReviews,
  page,
  limit,
}: FetchBooksParams): Promise<Book[]> => {
  const queryParams = new URLSearchParams({
    languageRegion,
    seed,
    avgLikes: avgLikes.toString(),
    avgReviews: avgReviews.toString(),
    page: page.toString(),
    limit: limit.toString(),
  });

  try {
    const response = await fetch(`${API_BASE_URL}/api/books?${queryParams}`);

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();
    return data.books;
  } catch (error) {
    console.error("Error fetching books:", error);
    throw error;
  }
};

export const exportToCSV = (books: Book[]): void => {
  console.log("Exporting books to CSV:", books.length);
};
