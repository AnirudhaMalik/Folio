import express from "express";
import { authMiddleware } from "../middlewares/auth.js";
import {
  addUserBook,
  deleteUserBook,
  getUserBook,
  getUserBookStatus,
  searchUserBook,
  updateUserBook,
} from "../controllers/userBook.js";

const router = express.Router();

router.post("/", authMiddleware, addUserBook);
router.get("/", authMiddleware, searchUserBook);

router.get("/book/:googleBooksId", authMiddleware, getUserBookStatus);

router.get("/:bookId", authMiddleware, getUserBook);

router.put("/:bookId", authMiddleware, updateUserBook);
router.delete("/:bookId", authMiddleware, deleteUserBook);

export default router;
