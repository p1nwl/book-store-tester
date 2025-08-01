import React, { useState, useEffect, useCallback } from "react";
import Controls from "./components/Controls";
import BookTable from "./components/BookTable";
import type { Book } from "./types/book";
import { fetchBooks } from "./utils/api";
import type { FetchBooksParams } from "./utils/api";
import { exportToCSV } from "./utils/exportToCSV";
import GalleryView from "./components/GalleryView";
import BookModal from "./components/BookModal";
import "./App.css";

const MAX_BOOKS = 1000;

const App: React.FC = () => {
  const [languageRegion, setLanguageRegion] = useState<string>("en-US");
  const [seed, setSeed] = useState<string>(() =>
    Math.random().toString(36).substring(2, 15)
  );
  const [avgLikes, setAvgLikes] = useState<number>(3.7);
  const [avgReviews, setAvgReviews] = useState<number>(4.7);
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [expandedBookId, setExpandedBookId] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState<number>(0);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [hasMore, setHasMore] = useState<boolean>(true);
  const [viewMode, setViewMode] = useState<"table" | "gallery">("table");

  const handleExportToCSV = useCallback(() => {
    console.log(`Начинаем экспорт ${books.length} книг в CSV`);
    exportToCSV(books);
  }, [books]);

  const generateRandomSeed = useCallback(() => {
    const newSeed = Math.random().toString(36).substring(2, 15);
    setSeed(newSeed);
  }, []);

  const loadBooks = useCallback(
    async (page: number, append: boolean = false) => {
      console.log(`loadBooks called with page=${page}, append=${append}`);
      setLoading(true);
      setError(null);

      const itemsOnFirstPage = 20;
      const itemsOnSubsequentPages = 10;
      const totalBooksLoadedSoFar =
        page === 0 ? 0 : itemsOnFirstPage + (page - 1) * itemsOnSubsequentPages;
      const limitForThisPage =
        page === 0 ? itemsOnFirstPage : itemsOnSubsequentPages;

      const potentialTotalAfterLoad = totalBooksLoadedSoFar + limitForThisPage;
      const isAtOrExceedingMax =
        totalBooksLoadedSoFar >= MAX_BOOKS ||
        potentialTotalAfterLoad > MAX_BOOKS;

      if (isAtOrExceedingMax) {
        console.log(
          `Достигнут лимит MAX_BOOKS (${MAX_BOOKS}). Остановка загрузки.`
        );
        setHasMore(false);
        setLoading(false);
        return;
      }

      const params: FetchBooksParams = {
        languageRegion,
        seed,
        avgLikes,
        avgReviews,
        page,
        limit: limitForThisPage,
      };

      console.log(`Запрос данных: page=${page}, append=${append}`);

      try {
        const newBooks = await fetchBooks(params);
        const booksActuallyReceived = newBooks.length;
        console.log(
          `Получено ${booksActuallyReceived} книг. Ожидаемый лимит: ${params.limit}`
        );

        if (append) {
          setBooks((prevBooks) => [...prevBooks, ...newBooks]);
        } else {
          setBooks(newBooks);
        }

        const isUnderMaxLimit =
          totalBooksLoadedSoFar + booksActuallyReceived < MAX_BOOKS;
        const didServerReturnBooks = booksActuallyReceived > 0;
        const newHasMoreValue = isUnderMaxLimit && didServerReturnBooks;
        console.log(`hasMore будет установлен в: ${newHasMoreValue}`);
        setHasMore(newHasMoreValue);

        setCurrentPage(page);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "An unknown error occurred"
        );
        console.error("Failed to load books:", err);
        setHasMore(false);
      } finally {
        setLoading(false);
      }
    },
    [languageRegion, seed, avgLikes, avgReviews]
  );

  useEffect(() => {
    console.log("App useEffect: Resetting state due to parameter change");
    setBooks([]);
    setExpandedBookId(null);
    setCurrentPage(0);
    setHasMore(MAX_BOOKS > 0);
    loadBooks(0, false);
  }, [languageRegion, seed, avgLikes, avgReviews, loadBooks]);

  const loadMoreBooks = useCallback(() => {
    console.log(
      "loadMoreBooks called. hasMore:",
      hasMore,
      "loading:",
      loading,
      "currentPage:",
      currentPage
    );
    if (!hasMore || loading) return;
    console.log("loadMoreBooks: proceeding to load page", currentPage + 1);
    loadBooks(currentPage + 1, true);
  }, [hasMore, loading, currentPage, loadBooks]);

  const handleLanguageRegionChange = (value: string) => {
    setLanguageRegion(value);
  };

  const handleSeedChange = (value: string) => {
    setSeed(value);
  };

  const handleAvgLikesChange = (value: number) => {
    setAvgLikes(value);
  };

  const handleAvgReviewsChange = (value: number) => {
    setAvgReviews(value);
  };
  const toggleBookDetails = (bookId: string) => {
    setExpandedBookId((prevId) => (prevId === bookId ? null : bookId));
  };

  const openBookModal = (book: Book) => {
    setSelectedBook(book);
  };

  const closeBookModal = () => {
    setSelectedBook(null);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Book Store Tester</h1>
      </header>

      <main className="app-main">
        <Controls
          languageRegion={languageRegion}
          seed={seed}
          avgLikes={avgLikes}
          avgReviews={avgReviews}
          onLanguageRegionChange={handleLanguageRegionChange}
          onSeedChange={handleSeedChange}
          onGenerateRandomSeed={generateRandomSeed}
          onAvgLikesChange={handleAvgLikesChange}
          onAvgReviewsChange={handleAvgReviewsChange}
          onExportToCSV={handleExportToCSV}
        />

        <div className="view-toggle">
          <button
            className={viewMode === "table" ? "active" : ""}
            onClick={() => setViewMode("table")}
          >
            Table View
          </button>
          <button
            className={viewMode === "gallery" ? "active" : ""}
            onClick={() => setViewMode("gallery")}
          >
            Gallery View
          </button>
        </div>

        {error && <div className="error-message">Error: {error}</div>}

        {viewMode === "table" ? (
          <BookTable
            books={books}
            loading={loading}
            expandedBookId={expandedBookId}
            hasMore={hasMore}
            onLoadMore={loadMoreBooks}
            onToggleBookDetails={toggleBookDetails}
          />
        ) : (
          <GalleryView books={books} onOpenBookDetails={openBookModal} />
        )}

        <BookTable
          books={books}
          loading={loading}
          expandedBookId={expandedBookId}
          hasMore={hasMore}
          onLoadMore={loadMoreBooks}
          onToggleBookDetails={toggleBookDetails}
        />
        <BookModal book={selectedBook} onClose={closeBookModal} />
      </main>
    </div>
  );
};

export default App;
