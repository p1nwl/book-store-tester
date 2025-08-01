import express, { Request, Response } from "express";
import { generateBooks } from "../utils/dataGenerator";

const router = express.Router();

router.get("/books", async (req: Request, res: Response) => {
  try {
    const { languageRegion, seed, avgLikes, avgReviews, page, limit } =
      req.query;

    if (!languageRegion || typeof languageRegion !== "string") {
      return res
        .status(400)
        .json({ error: "Missing or invalid languageRegion parameter" });
    }

    if (!seed || (typeof seed !== "string" && typeof seed !== "number")) {
      return res
        .status(400)
        .json({ error: "Missing or invalid seed parameter" });
    }

    const avgLikesNum = Number(avgLikes);
    const avgReviewsNum = Number(avgReviews);
    const pageNum = Number(page);
    const limitNum = Number(limit) || (pageNum === 0 ? 20 : 10);

    if (
      isNaN(avgLikesNum) ||
      isNaN(avgReviewsNum) ||
      isNaN(pageNum) ||
      isNaN(limitNum)
    ) {
      return res.status(400).json({ error: "Invalid numeric parameters" });
    }

    const books = await generateBooks({
      languageRegion,
      seed: seed.toString(),
      avgLikes: avgLikesNum,
      avgReviews: avgReviewsNum,
      page: pageNum,
      limit: limitNum,
    });

    res.json({ books });
  } catch (error) {
    console.error("Error generating books:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
