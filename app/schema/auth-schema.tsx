import { z } from "zod";

export const LoginSchema = z.object({
    email: z.string()
        .min(1, "Email is required")
        .email("Must a valid email"),
    password: z.string()
        .min(8, "Password must be at least 8 characters.")
})

