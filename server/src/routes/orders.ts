import { Router } from "express";
import { Cart } from "../models/Cart.js";
import { Order } from "../models/Order.js";
import { requireAuth, type AuthedRequest } from "../middleware/auth.js";
import { HttpError } from "../middleware/errorHandler.js";

const router = Router();

router.use(requireAuth);

router.get("/", async (req: AuthedRequest, res, next) => {
  try {
    const orders = await Order.find({ userId: req.auth!.userId }).sort({
      createdAt: -1,
    });
    res.json(
      orders.map((o) => ({
        id: o._id.toString(),
        items: o.items.map((i) => ({
          id: i.itemId,
          type: i.itemType,
          title: i.title,
          price: i.price,
          size: i.size,
          quantity: i.quantity,
          image: i.image || undefined,
        })),
        total: o.total,
        status: o.status,
        createdAt: o.get("createdAt"),
      })),
    );
  } catch (err) {
    next(err);
  }
});

router.post("/", async (req: AuthedRequest, res, next) => {
  try {
    const cart = await Cart.findOne({ userId: req.auth!.userId });
    if (!cart || cart.items.length === 0) {
      throw new HttpError(400, "Cart is empty");
    }

    const total = cart.items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0,
    );

    const order = await Order.create({
      userId: req.auth!.userId,
      items: cart.items,
      total,
      status: "placed",
    });

    cart.set("items", []);
    await cart.save();

    res.status(201).json({
      id: order._id.toString(),
      items: order.items.map((i) => ({
        id: i.itemId,
        type: i.itemType,
        title: i.title,
        price: i.price,
        size: i.size,
        quantity: i.quantity,
        image: i.image || undefined,
      })),
      total: order.total,
      status: order.status,
      createdAt: order.get("createdAt"),
    });
  } catch (err) {
    next(err);
  }
});

export default router;
