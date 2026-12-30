import { BooksMapper } from "../mappers/books.mapper";
import { Book, BookDBO, NewBookDTO } from "../models/book.model";
import { AbstractService } from "./abstract.service";

export class BooksService extends AbstractService {
  protected static dbPath: string = "data/books.json";

  private static readBooksDB(): Book[] {
    return BooksService.readDB<BookDBO, Book>(BooksMapper.fromDBO);
  }

  private static writeBooksDB(books: Book[]): boolean {
    return BooksService.writeDB<Book, BookDBO>(books, BooksMapper.toDBO);
  }

   static getAll(): Book[] {
    return BooksService.readBooksDB();
  }

   static getById(id: number): Book | undefined {
    return this.readBooksDB().find((book) => book.id === id);
  }

  static create(newBook: NewBookDTO): Book | undefined {
    const books = this.readBooksDB();
    const book: Book = {
      id: BooksService.getNextId(books),
      title: newBook.title,
      author: newBook.author,
      year: newBook.year,
      available: true,
    };
    books.push(book);
    if (!this.writeBooksDB(books)) return undefined;
    return book;
  }

  static delete(id: number): boolean{
    if(!this.getById(id)) return false;
    const books = this.readBooksDB().filter((book )=> book.id !== id);
    return this.writeBooksDB(books);
  }
}
