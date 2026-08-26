import express from "express";
import cors from "cors";
import { env } from "./config/env.js";
import { connectDb } from "./db/connect.js";
import { errorHandler } from "./middleware/errorHandler.js";
import authRoutes from "./routes/auth.js";
import beansRoutes from "./routes/beans.js";
import recipesRoutes from "./routes/recipes.js";
import favoritesRoutes from "./routes/favorites.js";
import cartRoutes from "./routes/cart.js";
import ordersRoutes from "./routes/orders.js";
import contactsRoutes from "./routes/contacts.js";

async function main() {
  await connectDb();

  const app = express();
  app.use(
    cors({
      origin: env.CLIENT_ORIGIN,
      credentials: true,
    }),
  );
  app.use(express.json());

  app.get("/api/health", (_req, res) => {
    res.json({ ok: true });
  });

  app.use("/api/auth", authRoutes);
  app.use("/api/beans", beansRoutes);
  app.use("/api/recipes", recipesRoutes);
  app.use("/api/favorites", favoritesRoutes);
  app.use("/api/cart", cartRoutes);
  app.use("/api/orders", ordersRoutes);
  app.use("/api/contacts", contactsRoutes);

  app.use(errorHandler);

  app.listen(env.PORT, () => {
    console.log(`API listening on http://localhost:${env.PORT}`);
  });
}

main().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
