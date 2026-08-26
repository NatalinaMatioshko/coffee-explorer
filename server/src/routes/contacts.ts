import { Router } from "express";
import { z } from "zod";
import { ContactMessage } from "../models/ContactMessage.js";
import { validateBody } from "../middleware/validate.js";

const router = Router();

const contactSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Valid email is required"),
  message: z.string().min(1, "Message is required"),
});

router.post("/", validateBody(contactSchema), async (req, res, next) => {
  try {
    const body = req.body as z.infer<typeof contactSchema>;
    const doc = await ContactMessage.create(body);
    res.status(201).json({
      id: doc._id.toString(),
      name: doc.name,
      email: doc.email,
      message: doc.message,
      createdAt: doc.createdAt,
    });
  } catch (err) {
    next(err);
  }
});

export default router;
