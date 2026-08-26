import mongoose, { Schema, type InferSchemaType } from "mongoose";

const beanSchema = new Schema(
  {
    legacyId: { type: Number, required: true, unique: true },
    name: { type: String, required: true },
    country: { type: String, required: true },
    roast_level: { type: String, required: true },
    process_method: { type: String, required: true },
    quantity: { type: Number, required: true },
    image: { type: String, default: "" },
    price: { type: Number, required: true, default: 12 },
  },
  { timestamps: true },
);

export type BeanDoc = InferSchemaType<typeof beanSchema>;

export const Bean = mongoose.model("Bean", beanSchema);
