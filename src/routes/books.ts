import express from "express";
import { fetchBook, saveBook, searchBook } from "../controllers/books.js";
import { authMiddleware } from "../middlewares/auth.js";

const router = express.Router();

router.get("/search", searchBook); //search googleBooks API
router.get("/:googleBooksId", fetchBook); //get single book from googleId
router.post("/save", authMiddleware, saveBook); //save selected book locally

export default router;
