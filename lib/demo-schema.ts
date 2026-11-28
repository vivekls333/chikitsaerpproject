import { z } from "zod";

/** Demo request (spec §6.16). Shared by the server action and its tests. */
export const ORG_SIZES = ["Single clinic", "One hospital", "Hospital network"] as const;

export const demoRequestSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name.").max(120, "That name is too long."),
  email: z.email("Please enter a valid work email.").trim().max(200),
  phone: z
    .string()
    .trim()
    .transform((v) => v.replace(/[\s()-]/g, ""))
    .refine((v) => v === "" || /^\+[1-9]\d{6,14}$/.test(v), "Use international format, e.g. +91 98765 43210.")
    .optional(),
  orgSize: z.enum(ORG_SIZES, "Please choose your organisation size."),
  // Hidden attribution fields
  utm: z.string().max(500).optional(),
  page: z.string().max(300).optional(),
  referrer: z.string().max(500).optional(),
});

export type DemoRequest = z.infer<typeof demoRequestSchema>;

export type DemoFormState =
  | { status: "idle" }
  | { status: "success" }
  | { status: "error"; message?: string; fieldErrors: Partial<Record<"name" | "email" | "phone" | "orgSize", string>>; values: Record<string, string> };
