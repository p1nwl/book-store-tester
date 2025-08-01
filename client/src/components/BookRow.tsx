import React from "react";
import BookDetails from "./BookDetails";
import type { Book } from "../types/book";

interface BookRowProps {
  book: Book;
  isExpanded: boolean;
  onToggleDetails: () => void;
}

const BookRow: React.FC<BookRowProps> = ({
  book,
  isExpanded,
  onToggleDetails,
}) => {
  return (
    <>
      <tr
        className={`book-row ${isExpanded ? "expanded" : ""}`}
        onClick={onToggleDetails}
      >
        <td>{book.index}</td>
        <td>{book.isbn}</td>
        <td>{book.title}</td>
        <td>{book.authors.join(", ")}</td>
        <td>{book.publisher}</td>
      </tr>
      {isExpanded && (
        <tr className="book-details-row">
          <td colSpan={5}>
            <BookDetails book={book} />
          </td>
        </tr>
      )}
    </>
  );
};

export default BookRow;
