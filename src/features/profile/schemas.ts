import { z } from "zod";

export const updateProfileSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters.")
    .max(80, "Name is too long."),
  email: z.email("Please enter a valid email address."),
  avatar_url: z.url("Avatar must be a valid URL.").or(z.literal("")),
  address: z.string().trim().min(5, "Address must be at least 5 characters."),
});

export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
