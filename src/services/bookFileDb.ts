import fs from "fs";
import path from "path";

export type Book = {
  bookNo: number;
  bookName: string;
};

type DbShape = { books: Book[] };

const dbPath = path.join(process.cwd(), "data", "books.json");

function readDb(): DbShape {
  try {
    if (!fs.existsSync(dbPath)) {
      const initialData: DbShape = { books: [] };
      fs.writeFileSync(dbPath, JSON.stringify(initialData, null, 2), "utf-8");
      return initialData;
    }
    const data = fs.readFileSync(dbPath, "utf-8");
    return JSON.parse(data); // [cite: 384, 415]
  } catch (error) {
    console.error("Error reading database:", error);
    return { books: [] };
  }
}

function writeDb(db: DbShape) {
  try {
    fs.writeFileSync(dbPath, JSON.stringify(db, null, 2), "utf-8"); // [cite: 413, 417]
  } catch (error) {
    console.error("Error writing to database:", error);
  }
}

export function readBooks(): Book[] {
  return readDb().books; // [cite: 672]
}

export function getBooksByName(name: string): Book[] {
  const books = readBooks();
  return books.filter((b) => b.bookName.toLowerCase().includes(name.toLowerCase())); // [cite: 433, 819]
}

export function addBook(bookName: string): Book {
  const db = readDb();
  // Unique and incremental ID (next = max + 1) [cite: 678]
  const maxNo = db.books.length > 0 ? Math.max(...db.books.map(b => b.bookNo)) : 0;
  const newBook: Book = { bookNo: maxNo + 1, bookName };
  
  db.books.push(newBook);
  writeDb(db);
  return newBook; // [cite: 673]
}

export function deleteBook(id: number): void {
  const db = readDb();
  db.books = db.books.filter((b) => b.bookNo !== id); // [cite: 818]
  writeDb(db);
}