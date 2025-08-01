import React from "react";
import type { Book } from "../types/book";
import BookDetails from "./BookDetails";

interface BookModalProps {
  book: Book | null;
  onClose: () => void;
}

const BookModal: React.FC<BookModalProps> = ({ book, onClose }) => {
  if (!book) return null;

  return (
    <div className="book-modal-overlay" onClick={onClose}>
      <div className="book-modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="book-modal-close" onClick={onClose}>
          &times;
        </button>
        <BookDetails book={book} />
      </div>
    </div>
  );
};

export default BookModal;
