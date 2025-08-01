import { Faker, base, de, en, ja, fr, es } from "@faker-js/faker";
import seedrandom from "seedrandom";
import { Book, Review } from "../types/book";

const times = (n: number, fn: (arg: any) => any, rng: () => number) => {
  return (arg: any) => {
    if (n < 0) throw new Error("The first argument cannot be negative.");
    let result = arg;
    for (let i = Math.floor(n); i > 0; i--) {
      result = fn(result);
    }
    if (rng() < n % 1) {
      result = fn(result);
    }
    return result;
  };
};

const LOCALE_MAP: Record<string, any[]> = {
  "en-US": [en, base],
  "de-DE": [de, en, base],
  "ja-JP": [ja, en, base],
  "fr-FR": [fr, en, base],
  "es-ES": [es, en, base],
};

const createFakerWithLocaleAndSeed = (
  localeDefs: any[],
  seed: number
): Faker => {
  try {
    const customFaker = new Faker({ locale: localeDefs });
    customFaker.seed(seed);
    return customFaker;
  } catch (error) {
    console.warn(
      `Failed to create Faker with locales, falling back to 'en'. Error:`,
      error
    );
    const defaultFaker = new Faker({ locale: [en, base] });
    defaultFaker.seed(seed);
    return defaultFaker;
  }
};

export const generateBooks = async ({
  languageRegion,
  seed,
  avgLikes,
  avgReviews,
  page,
  limit,
}: {
  languageRegion: string;
  seed: string;
  avgLikes: number;
  avgReviews: number;
  page: number;
  limit: number;
}): Promise<Book[]> => {
  try {
    const localeDefs = LOCALE_MAP[languageRegion] || [en, base];
    const masterSeed = `${seed}-${page}`;
    const books: Book[] = [];
    const itemsOnFirstPage = 20;
    const itemsOnSubsequentPages = 10;
    const startIndex =
      page === 0
        ? 1
        : itemsOnFirstPage + (page - 1) * itemsOnSubsequentPages + 1;

    for (let i = 0; i < limit; i++) {
      const globalIndex = startIndex + i;
      const bookSeed = `${masterSeed}-${globalIndex}`;
      const bookRng = seedrandom(bookSeed);
      const bookSeedNumber = Math.floor(bookRng() * 10000000000);
      const bookFaker = createFakerWithLocaleAndSeed(
        localeDefs,
        bookSeedNumber
      );
      const generateISBN = () => {
        let isbn = "978";
        for (let j = 0; j < 9; j++) {
          isbn += bookFaker.number.int({ min: 0, max: 9 });
        }
        let sum = 0;
        for (let j = 0; j < isbn.length; j++) {
          const digit = parseInt(isbn[j], 10);
          sum += j % 2 === 0 ? digit : digit * 3;
        }
        const checkDigit = (10 - (sum % 10)) % 10;
        isbn += checkDigit;
        return isbn;
      };

      const book: Book = {
        id: `book-${seed}-${globalIndex}`,
        index: globalIndex,
        isbn: generateISBN(),
        title: bookFaker.lorem.sentence({ min: 3, max: 7 }),
        authors: [],
        publisher: bookFaker.company.name(),
        likes: 0,
        reviews: [],
      };

      if (
        (bookFaker as any).book &&
        typeof (bookFaker as any).book.title === "function"
      ) {
        book.title = (bookFaker as any).book.title();
      } else {
        book.title = bookFaker.lorem.sentence({ min: 3, max: 7 });
      }

      const numAuthors = bookFaker.number.int({ min: 1, max: 3 });
      for (let j = 0; j < numAuthors; j++) {
        book.authors.push(
          `${bookFaker.person.firstName()} ${bookFaker.person.lastName()}`
        );
      }

      const likesGenerator = times(avgLikes, (n: number) => n + 1, bookRng);
      book.likes = Math.max(0, likesGenerator(0));

      const reviewSeed = `${bookSeed}-reviews`;
      const reviewRng = seedrandom(reviewSeed);

      const addReview = (reviews: Review[]) => {
        const newReview: Review = {
          id: `review-${seed}-${globalIndex}-${reviews.length}`,
          text: bookFaker.lorem.paragraphs({ min: 1, max: 3 }),
          author: `${bookFaker.person.firstName()} ${bookFaker.person.lastName()}`,
        };
        return [...reviews, newReview];
      };

      const reviewGenerator = times(avgReviews, addReview, reviewRng);
      book.reviews = reviewGenerator([]);

      books.push(book);
    }

    return books;
  } catch (error) {
    console.error("Error in generateBooks:", error);
    throw error;
  }
};
