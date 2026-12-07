import express from "express";
import { addToWatchList, removeMovieFromWatchList, updateMovieInWatchList } from "../controllers/watchlistController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import requestValidation from "../middleware/validationMiddleware.js";
import { addMovieToWatchlistSchema } from "../validators/watchlistValidators.js";

const router = express.Router();

router.use(authMiddleware)

router.post("/", requestValidation(addMovieToWatchlistSchema), addToWatchList);
router.delete("/:id", removeMovieFromWatchList);
router.put("/:id", updateMovieInWatchList);

export default router;