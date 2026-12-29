import { Router, Request, Response} from "express";
import { BooksService } from "../services/books.service";
import { BooksMapper } from "../mappers/books.mapper";
import { isNewBookDTO } from "../utils/guards";

export const booksController = Router();

booksController.get("/", (_req: Request, res: Response)=> {
    const books = BooksService.getAll();
    return res.status(200).json(books.map((book)=> BooksMapper.toDTO(book)));
});

booksController.get("/:id", (req: Request, res: Response)=>{
    const id = Number(req.params.id);
    const book = BooksService.getById(id);
    if(!book) return res.sendStatus(404);
    return res.status(200).json(BooksMapper.toDTO(book));
});

booksController.post("/", (req, res)=>{
    const body : unknown = req.body;
    if(!isNewBookDTO(body)) return res.sendStatus(400);
    const book = BooksService.create(body);
    if(!book) return res.sendStatus(500);
    return res.status(201).json(BooksMapper.toDTO(book));

});

booksController.delete("/:id", (req, res)=> {
    const id = Number(req.params.id);
   if(BooksService.delete(id)){
        return res.sendStatus(204);
   }
   return res.sendStatus(404);
})

