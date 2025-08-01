import type { Book } from "../types/book";
import Papa from "papaparse";

export const exportToCSV = (books: Book[]): void => {
  if (books.length === 0) {
    console.warn("Нет данных для экспорта");
    alert("Нет данных для экспорта");
    return;
  }

  try {
    const csvData = books.map((book) => ({
      Index: book.index,
      ISBN: book.isbn,
      Title: book.title,
      Authors: book.authors.join("; "),
      Publisher: book.publisher,
      Likes: book.likes,
      "Number of Reviews": book.reviews.length,
    }));

    const csv = Papa.unparse(csvData, {
      delimiter: ",",
    });

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
    link.setAttribute("href", url);
    link.setAttribute("download", `books_export_${timestamp}.csv`);
    link.style.visibility = "hidden";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);

    console.log(`Экспорт завершен: ${books.length} книг экспортировано в CSV`);
  } catch (error) {
    console.error("Ошибка при экспорте в CSV:", error);
    alert("Произошла ошибка при экспорте данных в CSV");
  }
};
