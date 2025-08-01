import React from "react";
import type { Book } from "../types/book";

interface BookDetailsProps {
  book: Book;
}

const BookDetails: React.FC<BookDetailsProps> = ({ book }) => {
  const coverImageUrl = `https://placehold.co/150x200?text=${encodeURIComponent(
    book.title
  )}`;

  return (
    <div className="book-details">
      <div className="book-details-header">
        <img
          src={coverImageUrl}
          alt={`${book.title} cover`}
          className="book-cover"
        />
        <div className="book-info">
          <h3>{book.title}</h3>
          <p>
            <strong>Authors:</strong> {book.authors.join(", ")}
          </p>
          <p>
            <strong>Publisher:</strong> {book.publisher}
          </p>
          <p>
            <strong>ISBN:</strong> {book.isbn}
          </p>
          <p>
            <strong>Likes:</strong> {book.likes}
          </p>
        </div>
      </div>

      <div className="reviews-section">
        <h4>Reviews ({book.reviews.length})</h4>
        {book.reviews.length > 0 ? (
          <ul className="reviews-list">
            {book.reviews.map((review) => (
              <li key={review.id} className="review-item">
                <p className="review-text">{review.text}</p>
                <p className="review-author">- {review.author}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p>No reviews yet.</p>
        )}
      </div>
    </div>
  );
};

export default BookDetails;
