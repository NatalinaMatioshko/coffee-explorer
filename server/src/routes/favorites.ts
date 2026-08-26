import { Router } from "express";
import { z } from "zod";
import { Favorite } from "../models/Favorite.js";
import { requireAuth, type AuthedRequest } from "../middleware/auth.js";
import { validateBody } from "../middleware/validate.js";
import { HttpError } from "../middleware/errorHandler.js";

const router = Router();

const addSchema = z.object({
  id: z.number().int(),
  type: z.enum(["drink", "bean"]),
  title: z.string().min(1),
});

router.use(requireAuth);

router.get("/", async (req: AuthedRequest, res, next) => {
  try {
    const items = await Favorite.find({ userId: req.auth!.userId }).sort({
      createdAt: -1,
    });
    res.json(
      items.map((f) => ({
        id: f.itemId,
        type: f.itemType,
        title: f.title,
      })),
    );
  } catch (err) {
    next(err);
  }
});

router.post("/", validateBody(addSchema), async (req: AuthedRequest, res, next) => {
  try {
    const { id, type, title } = req.body as z.infer<typeof addSchema>;
    const favorite = await Favorite.findOneAndUpdate(
      {
        userId: req.auth!.userId,
        itemId: id,
        itemType: type,
      },
      {
        userId: req.auth!.userId,
        itemId: id,
        itemType: type,
        title,
      },
      { upsert: true, new: true, setDefaultsOnInsert: true },
    );

    res.status(201).json({
      id: favorite.itemId,
      type: favorite.itemType,
      title: favorite.title,
    });
  } catch (err) {
    next(err);
  }
});

router.delete("/:type/:id", async (req: AuthedRequest, res, next) => {
  try {
    const type = req.params.type;
    if (type !== "drink" && type !== "bean") {
      throw new HttpError(400, "Invalid favorite type");
    }
    const id = Number(req.params.id);
    if (!Number.isFinite(id)) {
      throw new HttpError(400, "Invalid favorite id");
    }

    await Favorite.deleteOne({
      userId: req.auth!.userId,
      itemId: id,
      itemType: type,
    });

    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

export default router;
