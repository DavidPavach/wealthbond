import { z } from 'zod';

export const authSchema = z.object({
  identifier: z
    .string({ error: "Username or Email is required" })
    .min(3, { error: "Username or Email must be at least 3 characters long" })
    .trim(),

  password: z.string()
    .nonempty({ message: "This field is required" })
    .min(8, { message: "Password too short - should be 8 Chars minimum" }),
});

export const authAdminSchema = z.object({
  email: z
    .email({ error: "Email is required" })
    .trim(),

  password: z.string()
    .nonempty({ message: "This field is required" })
    .min(8, { message: "Password too short - should be 8 Chars minimum" }),
});

export type AuthInput = z.infer<typeof authSchema>;
export type AuthAdminInput = z.infer<typeof authAdminSchema>;