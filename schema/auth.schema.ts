import { REGEX } from "@/lib/constants";
import { z } from "zod";

export const loginSchema = z.object({
  email: z
    .email({
      error: (issue) =>
        issue.input === "" ? "Email is required" : "Invalid email address",
    })
    .trim()
    .refine((val) => !REGEX.FORBIDDEN_CODE.test(val), {
      error: "Invalid input: Code-like content is not allowed",
    }),
  password: z
    .string()
    .min(8, {
      error: (issue) =>
        issue.input === ""
          ? "Password is required"
          : "Password must be at least 8 characters long",
    })
    .trim()
    .refine((val) => !REGEX.FORBIDDEN_CODE.test(val), {
      error: "Invalid input: Code-like content is not allowed",
    }),
});

export const registerUserSchema = z.object({
  fullName: z
    .string({
      error: (issue) =>
        issue.input === "" ? "Full name is required" : "Invalid full name",
    })
    .min(3, "Full name must be at least 3 characters"),
  email: z
    .email({
      error: (issue) =>
        issue.input === "" ? "Email is required" : "Invalid email address",
    })
    .trim()
    .refine((val) => !REGEX.FORBIDDEN_CODE.test(val), {
      error: "Invalid input: Code-like content is not allowed",
    }),
  password: z
    .string()
    .min(8, {
      error: (issue) =>
        issue.input === ""
          ? "Password is required"
          : "Password must be at least 8 characters long",
    })
    .trim()
    .refine((val) => !REGEX.FORBIDDEN_CODE.test(val), {
      error: "Invalid input: Code-like content is not allowed",
    }),
  phone: z
    .string()
    .trim()
    .refine((val) => !REGEX.FORBIDDEN_CODE.test(val), {
      error: "Invalid input: Code-like content is not allowed",
    })
    .optional(),
  roleId: z.number().min(1, "Role is required"),
  companyName: z
    .string()
    .trim()
    .refine((val) => !REGEX.FORBIDDEN_CODE.test(val), {
      error: "Invalid input: Code-like content is not allowed",
    })
    .optional(),
  cnic: z
    .string()
    .min(13, "CNIC must be at least 13 digits")
    .max(15, "CNIC cannot exceed 15 characters")
    .trim()
    .refine((val) => !REGEX.FORBIDDEN_CODE.test(val), {
      error: "Invalid input: Code-like content is not allowed",
    }),
});

export const forgotPasswordSchema = z.object({
  email: z
    .email({
      error: (issue) => (issue.input === '' ? 'Email is required' : 'Invalid email address'),
    })
    .trim()
    .refine((val) => !REGEX.FORBIDDEN_CODE.test(val), {
      error: 'Invalid input: Code-like content is not allowed',
    }),
});

export const resetPasswordSchema = z.object({
  token: z.string().min(1, 'Token is required'),
  newPassword: z
    .string()
    .min(8, {
      error: (issue) => (issue.input === '' ? 'Password is required' : 'Password must be at least 8 characters long'),
    })
    .trim()
    .refine((val) => !REGEX.FORBIDDEN_CODE.test(val), {
      error: 'Invalid input: Code-like content is not allowed',
    }),
});

export type ForgotPasswordFormValues = z.infer<typeof forgotPasswordSchema>;
export type LoginFormValues = z.infer<typeof loginSchema>;
export type RegisterFormValues = z.infer<typeof registerUserSchema>;
export type ResetPasswordFormValues = z.infer<typeof resetPasswordSchema>;
