import * as z from "zod"

import mongoose from "mongoose";
export const bodySchema = {
 body:
    z.strictObject({
  email: z.string().email(),
  username: z.string().min(5).max(20),
  phone: z
    .string()
    .regex(/^01[0125][0-9]{8}$/, "Invalid Egyptian phone number"),
  
}
)
};

export const deleteSchema = {
  params: z.strictObject({
    id: z.string().refine(
      (id) => mongoose.Types.ObjectId.isValid(id),
      {
        message: "Invalid MongoDB ObjectId",
      }
    ),
  }),
};
export const updateBodySchema = {
  body: z.object({
    email: z.string().email().optional(),
    username: z.string().min(5).max(20).optional(),
    phone: z
      .string()
      .regex(/^01[0125][0-9]{8}$/)
      .optional(),
  }),
    params: z.strictObject({
    id: z.string().refine(
      (id) => mongoose.Types.ObjectId.isValid(id),
      {
        message: "Invalid MongoDB ObjectId",
      }
    ),
  }),
};