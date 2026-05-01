import { z } from "zod";
import type { TFunction } from "i18next";

export const createLoginSchema = (t: TFunction) =>
  z.object({
    email: z
      .string()
      .min(1, t("auth.validation.emailRequired"))
      .email(t("auth.validation.emailInvalid")),
    password: z
      .string()
      .min(1, t("auth.validation.passwordRequired"))
      .min(6, t("auth.validation.passwordMin")),
  });

export const createRegisterSchema = (t: TFunction) =>
  z.object({
    username: z
      .string()
      .min(1, t("auth.validation.usernameRequired"))
      .min(3, t("auth.validation.usernameMin")),
    email: z
      .string()
      .min(1, t("auth.validation.emailRequired"))
      .email(t("auth.validation.emailInvalid")),
    password: z
      .string()
      .min(1, t("auth.validation.passwordRequired"))
      .min(6, t("auth.validation.passwordMin")),
  });

export type LoginSchema = ReturnType<typeof createLoginSchema>;
export type RegisterSchema = ReturnType<typeof createRegisterSchema>;

export type LoginFormValues = z.infer<LoginSchema>;
export type RegisterFormValues = z.infer<RegisterSchema>;
