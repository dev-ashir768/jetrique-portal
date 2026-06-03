import { z } from "zod";

export const menuSchema = {
  create: z.object({
    title: z.string().min(1, "Title is required"),
    url: z.string().min(1, "URL is required"),
    icon: z.string().min(1, "Icon is required"),
    description: z.string().optional(),
    isActive: z.boolean().default(true),
    parentId: z.number().nullable().optional(),
  }),
};

export type CreateMenuValues = z.infer<typeof menuSchema.create>;
