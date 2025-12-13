import express from "express";
import cors from "cors";
import { ENV } from "./config/env.js";
import { db } from "./config/db.js";
import { Favourites } from "./db/schema.js";
import { and, eq } from "drizzle-orm";
import job from "./config/cron.js";

const app = express();
const PORT = ENV.PORT || 3000;

if (ENV.NODE_ENV === "production") job.start();

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "OK" });
});

app.post("/api/favourites", async (req, res) => {
  try {
    const { userId, recipeId, title, image, cookTime, servings } = req.body;

    if (!userId || recipeId === undefined || !title) {
      return res.status(400).json({ error: "Missing required fields" });
    }
    const newFavourite = await db
      .insert(Favourites)
      .values({
        userId,
        recipeId,
        title,
        image,
        cookTime,
        servings,
      })
      .returning();

    res.status(201).json(newFavourite[0]);
  } catch (err) {
    console.log("Error adding favourite:", err);
    res.status(500).json({ error: "Something went wrong" });
  }
});

app.delete("/api/favourites/:userId/:recipeId", async (req, res) => {
  try {
    const { userId, recipeId } = req.params;
    await db
      .delete(Favourites)
      .where(
        and(
          eq(Favourites.userId, userId),
          eq(Favourites.recipeId, parseInt(recipeId))
        )
      );
    res.status(200).json({ message: "Favourite deleted successfully" });
  } catch (err) {
    console.log("Error deleting favourite:", err);
    res.status(500).json({ error: "Something went wrong" });
  }
});

app.get("/api/favourites/:userId", async (req, res) => {
  try {
    const { userId } = req.params;
    const favourites = await db
      .select()
      .from(Favourites)
      .where(eq(Favourites.userId, userId));
    res.status(200).json(favourites);
  } catch (err) {
    console.log("Error fetching favourites:", err);
    res.status(500).json({ error: "Something went wrong" });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
