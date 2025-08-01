import React, { useEffect, useRef } from "react";
import BookRow from "./BookRow";
import type { Book } from "../types/book";

interface BookTableProps {
  books: Book[];
  loading: boolean;
  expandedBookId: string | null;
  hasMore: boolean;
  onLoadMore: () => void;
  onToggleBookDetails: (bookId: string) => void;
}

const BookTable: React.FC<BookTableProps> = ({
  books,
  loading,
  expandedBookId,
  hasMore,
  onLoadMore,
  onToggleBookDetails,
}) => {
  const loaderRef = useRef<HTMLTableRowElement>(null);
  const onLoadMoreRef = useRef(onLoadMore);

  useEffect(() => {
    onLoadMoreRef.current = onLoadMore;
  }, [onLoadMore]);

  useEffect(() => {
    console.log("BookTable useEffect: Setting up IntersectionObserver");
    const observer = new IntersectionObserver(
      (entries) => {
        console.log(
          "IntersectionObserver callback:",
          entries[0].isIntersecting,
          "hasMore:",
          hasMore,
          "loading:",
          loading
        );
        if (entries[0].isIntersecting && hasMore && !loading) {
          console.log(
            "IntersectionObserver: Conditions met, calling onLoadMore via ref"
          );
          onLoadMoreRef.current();
        }
      },
      { threshold: 1.0 }
    );

    const currentLoaderRef = loaderRef.current;

    if (currentLoaderRef) {
      console.log("BookTable useEffect: Observing loaderRef element");
      observer.observe(currentLoaderRef);
    }

    return () => {
      console.log("BookTable useEffect: Cleaning up IntersectionObserver");
      if (currentLoaderRef) {
        observer.unobserve(currentLoaderRef);
      }
    };
  }, [hasMore, loading]);

  return (
    <div className="book-table-container">
      <table className="book-table">
        <thead>
          <tr>
            <th>Index</th>
            <th>ISBN</th>
            <th>Title</th>
            <th>Author(s)</th>
            <th>Publisher</th>
          </tr>
        </thead>
        <tbody>
          {books.map((book) => (
            <BookRow
              key={book.id}
              book={book}
              isExpanded={book.id === expandedBookId}
              onToggleDetails={() => onToggleBookDetails(book.id)}
            />
          ))}
          {hasMore && (
            <tr>
              <td colSpan={5} style={{ padding: 0, border: "none" }}>
                <div ref={loaderRef} style={{ height: "20px" }}></div>
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default BookTable;
