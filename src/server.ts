import express, { Request, Response } from "express";
import path from "path";
import { addBook, readBooks, getBooksByName, deleteBook } from "./services/bookFileDb";

const app = express();
const PORT = 3000;

// Middleware [cite: 687-689]
app.use(express.urlencoded({ extended: true })); 
app.use(express.json()); 
app.use(express.static(path.join(process.cwd(), "public")));

// Routes
app.get("/", (req: Request, res: Response) => {
  res.sendFile(path.join(process.cwd(), "public", "index.html")); // [cite: 684]
});

app.get("/books", (req: Request, res: Response) => {
  res.json(readBooks()); // [cite: 685]
});

app.get("/books/search", (req: Request, res: Response) => {
  const name = req.query.name as string; // [cite: 481, 819]
  res.json(getBooksByName(name || ""));
});

app.post("/books/add", (req: Request, res: Response) => {
  const bookName = req.body.bookName?.trim(); // [cite: 691]
  if (!bookName) return res.status(400).send("Book name is required"); // [cite: 692]
  
  addBook(bookName);
  res.redirect("/"); // [cite: 693]
});

app.delete("/books/:id", (req: Request, res: Response) => {
  const id = Number(req.params.id); // [cite: 482]
  deleteBook(id);
  res.json({ success: true }); // [cite: 818]
});

app.listen(PORT, () => console.log(`Server: http://localhost:${PORT}`));