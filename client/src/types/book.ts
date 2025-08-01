export interface Book {
  id: string;
  index: number;
  isbn: string;
  title: string;
  authors: string[];
  publisher: string;
  likes: number;
  reviews: Review[];
}

export interface Review {
  id: string;
  text: string;
  author: string;
}
