import { Router } from "express";
import { Bean } from "../models/Bean.js";
import { HttpError } from "../middleware/errorHandler.js";

const router = Router();

function mapBean(bean: {
  legacyId: number;
  name: string;
  country: string;
  roast_level: string;
  process_method: string;
  quantity: number;
  image?: string | null;
  price: number;
}) {
  return {
    id: bean.legacyId,
    name: bean.name,
    country: bean.country,
    roast_level: bean.roast_level,
    process_method: bean.process_method,
    quantity: bean.quantity,
    image: bean.image || undefined,
    price: bean.price,
  };
}

router.get("/", async (_req, res, next) => {
  try {
    const beans = await Bean.find().sort({ legacyId: 1 });
    res.json(beans.map(mapBean));
  } catch (err) {
    next(err);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isFinite(id)) {
      throw new HttpError(400, "Invalid bean id");
    }
    const bean = await Bean.findOne({ legacyId: id });
    if (!bean) {
      throw new HttpError(404, "Bean not found");
    }
    res.json(mapBean(bean));
  } catch (err) {
    next(err);
  }
});

export default router;
