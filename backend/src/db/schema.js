import { pgTable, serial, timestamp, integer, text } from "drizzle-orm/pg-core";

export const Favourites = pgTable("favourites", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(),
  recipeId: integer("recipe_id").notNull(),
  title: text("title").notNull(),
  image: text("image"),
  cookTime: integer("cook_time"),
  servings: integer("servings"),
  createdAt: timestamp("created_at").defaultNow(),
});
