import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Enter a valid admin email"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  role: z.enum([
    "Super Admin",
    "Admin",
    "Soil Manager",
    "Finance Manager",
    "Field Employee",
  ]),
  remember: z.boolean(),
});

export type LoginFormValues = z.infer<typeof loginSchema>;
