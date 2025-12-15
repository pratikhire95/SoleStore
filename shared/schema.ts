import { z } from "zod";

// Brand types
export const brands = ["Nike", "Adidas", "New Balance", "Sketchers", "Puma"] as const;
export type Brand = typeof brands[number];

// Product categories
export const categories = ["Running", "Basketball", "Lifestyle", "Training", "Walking"] as const;
export type Category = typeof categories[number];

// Available sizes
export const sizes = [6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 11.5, 12, 13] as const;
export type Size = typeof sizes[number];

// Colors
export const colors = ["Black", "White", "Red", "Blue", "Grey", "Green", "Orange", "Pink", "Multi"] as const;
export type Color = typeof colors[number];

// Product schema
export const productSchema = z.object({
  id: z.string(),
  name: z.string(),
  brand: z.enum(brands),
  category: z.enum(categories),
  price: z.number(),
  originalPrice: z.number().optional(),
  description: z.string(),
  images: z.array(z.string()),
  sizes: z.array(z.number()),
  colors: z.array(z.enum(colors)),
  featured: z.boolean().default(false),
  newArrival: z.boolean().default(false),
  rating: z.number().min(0).max(5),
  reviewCount: z.number(),
});

export type Product = z.infer<typeof productSchema>;

// Cart item schema
export const cartItemSchema = z.object({
  id: z.string(),
  productId: z.string(),
  name: z.string(),
  brand: z.enum(brands),
  price: z.number(),
  image: z.string(),
  size: z.number(),
  color: z.enum(colors),
  quantity: z.number().min(1),
});

export type CartItem = z.infer<typeof cartItemSchema>;

// Insert cart item schema (for adding to cart)
export const insertCartItemSchema = cartItemSchema.omit({ id: true });
export type InsertCartItem = z.infer<typeof insertCartItemSchema>;

// Filter schema for product listing
export const productFilterSchema = z.object({
  brands: z.array(z.enum(brands)).optional(),
  categories: z.array(z.enum(categories)).optional(),
  sizes: z.array(z.number()).optional(),
  colors: z.array(z.enum(colors)).optional(),
  minPrice: z.number().optional(),
  maxPrice: z.number().optional(),
  search: z.string().optional(),
  sortBy: z.enum(["price-asc", "price-desc", "newest", "popular"]).optional(),
});

export type ProductFilter = z.infer<typeof productFilterSchema>;

// Keep existing user schema for compatibility
import { sql } from "drizzle-orm";
import { pgTable, text, varchar } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
