import { z } from "zod";

export const projectSchema = z.object({
  projectName: z
    .string()
    .min(3, "Project name must be at least 3 characters."),

  propertyType: z
    .string()
    .min(1, "Select a property type."),

  interiorStyle: z
    .string()
    .min(1, "Select an interior style."),

  budget: z
    .coerce
    .number()
    .positive("Budget must be greater than zero."),

  location: z
    .string()
    .min(2, "Location is required."),

  description: z
    .string()
    .optional(),
});