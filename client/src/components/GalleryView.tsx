import React from "react";
import type { Book } from "../types/book";

interface GalleryViewProps {
  books: Book[];
  onOpenBookDetails: (book: Book) => void;
}

const GalleryView: React.FC<GalleryViewProps> = ({
  books,
  onOpenBookDetails,
}) => {
  if (books.length === 0) {
    return <div className="gallery-view">No books to display.</div>;
  }

  return (
    <div className="gallery-view">
      {books.map((book) => (
        <div key={book.id} className="gallery-item">
          <div
            className="gallery-item-card"
            onClick={() => onOpenBookDetails(book)}
          >
            <img
              src={`https://placehold.co/150x200?text=${encodeURIComponent(
                book.title.substring(0, 20)
              )}`}
              alt={`${book.title} cover`}
              className="gallery-item-cover"
            />
            <div className="gallery-item-info">
              <h3 className="gallery-item-title">{book.title}</h3>
              <p className="gallery-item-author">{book.authors.join(", ")}</p>
              <p className="gallery-item-publisher">{book.publisher}</p>
              <div className="gallery-item-stats">
                <span>Likes: {book.likes}</span>
                <span>Reviews: {book.reviews.length}</span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default GalleryView;
