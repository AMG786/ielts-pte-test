"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { authenticateCurrentUser, updateCurrentUserAuth } from "@/lib/data/repository";
import type { AuthFormState } from "@/lib/types/domain";

const signInSchema = z.object({
  email: z.string().email("Enter a valid email address."),
  password: z.string().min(6, "Password must be at least 6 characters.")
});

const signUpSchema = z.object({
  fullName: z.string().min(2, "Enter your full name."),
  email: z.string().email("Enter a valid email address."),
  password: z.string().min(8, "Password must be at least 8 characters."),
  confirmPassword: z.string().min(8, "Confirm your password.")
});

export async function signInAction(
  _previous: AuthFormState,
  formData: FormData
): Promise<AuthFormState> {
  const parsed = signInSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password")
  });

  if (!parsed.success) {
    return {
      ok: false,
      message: parsed.error.issues[0]?.message ?? "Invalid sign in data."
    };
  }

  const authenticated = await authenticateCurrentUser(parsed.data.email, parsed.data.password);

  if (!authenticated) {
    return {
      ok: false,
      message: "Incorrect email or password."
    };
  }

  revalidatePath("/dashboard");

  return {
    ok: true,
    message: "Signed in successfully (iteration 1 local auth stub)."
  };
}

export async function signUpAction(
  _previous: AuthFormState,
  formData: FormData
): Promise<AuthFormState> {
  const parsed = signUpSchema.safeParse({
    fullName: formData.get("fullName"),
    email: formData.get("email"),
    password: formData.get("password"),
    confirmPassword: formData.get("confirmPassword")
  });

  if (!parsed.success) {
    return {
      ok: false,
      message: parsed.error.issues[0]?.message ?? "Invalid sign up data."
    };
  }

  if (parsed.data.password !== parsed.data.confirmPassword) {
    return {
      ok: false,
      message: "Passwords do not match."
    };
  }

  await updateCurrentUserAuth(parsed.data.fullName, parsed.data.email, parsed.data.password);

  revalidatePath("/auth");
  revalidatePath("/dashboard");

  return {
    ok: true,
    message: "Account saved successfully (iteration 1 local auth stub)."
  };
}
