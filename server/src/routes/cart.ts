import { Router } from "express";
import { z } from "zod";
import { Cart } from "../models/Cart.js";
import { requireAuth, type AuthedRequest } from "../middleware/auth.js";
import { validateBody } from "../middleware/validate.js";
import { HttpError } from "../middleware/errorHandler.js";

const router = Router();

const addItemSchema = z.object({
  id: z.number().int(),
  type: z.enum(["drink", "bean"]),
  title: z.string().min(1),
  price: z.number().positive(),
  size: z.number().positive(),
  image: z.string().optional(),
  quantity: z.number().int().positive().optional(),
});

const patchItemSchema = z.object({
  id: z.number().int(),
  type: z.enum(["drink", "bean"]),
  size: z.number().positive(),
  quantity: z.number().int().min(0),
});

function mapCartItems(
  items: Array<{
    itemId: number;
    itemType: "drink" | "bean";
    title: string;
    price: number;
    size: number;
    quantity: number;
    image?: string | null;
  }>,
) {
  return items.map((i) => ({
    id: i.itemId,
    type: i.itemType,
    title: i.title,
    price: i.price,
    size: i.size,
    quantity: i.quantity,
    image: i.image || undefined,
  }));
}

async function getOrCreateCart(userId: string) {
  let cart = await Cart.findOne({ userId });
  if (!cart) {
    cart = await Cart.create({ userId, items: [] });
  }
  return cart;
}

function sameItem(
  a: { itemId: number; itemType: string; size: number },
  b: { itemId: number; itemType: string; size: number },
) {
  return a.itemId === b.itemId && a.itemType === b.itemType && a.size === b.size;
}

router.use(requireAuth);

router.get("/", async (req: AuthedRequest, res, next) => {
  try {
    const cart = await getOrCreateCart(req.auth!.userId);
    res.json({ items: mapCartItems(cart.items) });
  } catch (err) {
    next(err);
  }
});

router.post(
  "/items",
  validateBody(addItemSchema),
  async (req: AuthedRequest, res, next) => {
    try {
      const body = req.body as z.infer<typeof addItemSchema>;
      const quantity = body.quantity ?? 1;
      const cart = await getOrCreateCart(req.auth!.userId);
      const key = {
        itemId: body.id,
        itemType: body.type,
        size: body.size,
      };

      const existing = cart.items.find((i) => sameItem(i, key));
      if (existing) {
        existing.quantity += quantity;
      } else {
        cart.items.push({
          itemId: body.id,
          itemType: body.type,
          title: body.title,
          price: body.price,
          size: body.size,
          quantity,
          image: body.image ?? "",
        });
      }

      await cart.save();
      res.status(201).json({ items: mapCartItems(cart.items) });
    } catch (err) {
      next(err);
    }
  },
);

router.patch(
  "/items",
  validateBody(patchItemSchema),
  async (req: AuthedRequest, res, next) => {
    try {
      const body = req.body as z.infer<typeof patchItemSchema>;
      const cart = await getOrCreateCart(req.auth!.userId);
      const key = {
        itemId: body.id,
        itemType: body.type,
        size: body.size,
      };

      if (body.quantity <= 0) {
        cart.set(
          "items",
          cart.items.filter((i) => !sameItem(i, key)),
        );
      } else {
        const existing = cart.items.find((i) => sameItem(i, key));
        if (!existing) {
          throw new HttpError(404, "Cart item not found");
        }
        existing.quantity = body.quantity;
      }

      await cart.save();
      res.json({ items: mapCartItems(cart.items) });
    } catch (err) {
      next(err);
    }
  },
);

router.delete(
  "/items/:type/:id/:size",
  async (req: AuthedRequest, res, next) => {
    try {
      const type = req.params.type;
      if (type !== "drink" && type !== "bean") {
        throw new HttpError(400, "Invalid item type");
      }
      const id = Number(req.params.id);
      const size = Number(req.params.size);
      if (!Number.isFinite(id) || !Number.isFinite(size)) {
        throw new HttpError(400, "Invalid item key");
      }

      const cart = await getOrCreateCart(req.auth!.userId);
      cart.set(
        "items",
        cart.items.filter(
          (i) =>
            !(i.itemId === id && i.itemType === type && i.size === size),
        ),
      );
      await cart.save();
      res.json({ items: mapCartItems(cart.items) });
    } catch (err) {
      next(err);
    }
  },
);

router.delete("/", async (req: AuthedRequest, res, next) => {
  try {
    const cart = await getOrCreateCart(req.auth!.userId);
    cart.set("items", []);
    await cart.save();
    res.json({ items: [] });
  } catch (err) {
    next(err);
  }
});

export default router;
