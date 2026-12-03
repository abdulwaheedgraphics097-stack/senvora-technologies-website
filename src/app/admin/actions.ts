"use server";

import { redirect } from "next/navigation";
import { db } from "@/db";
import { adminUsers, passwordResetTokens } from "@/db/schema";
import { createSession, destroySession, hashPassword, hashToken, verifyPassword } from "@/lib/auth";
import { ensureSeeded, hasAdminUser } from "@/lib/site";
import { eq, and, gt, isNull } from "drizzle-orm";
import { randomBytes } from "crypto";
import { z } from "zod";

function getString(formData: FormData, key: string) {
  const v = formData.get(key);
  return typeof v === "string" ? v : "";
}

export async function loginAction(_: any, formData: FormData) {
  await ensureSeeded();
  const email = getString(formData, "email").toLowerCase().trim();
  const password = getString(formData, "password");
  const next = getString(formData, "next") || "/admin";
  const schema = z.object({ email: z.string().email(), password: z.string().min(1) });
  const parsed = schema.safeParse({ email, password });
  if (!parsed.success) return { error: "Invalid email or password." };
  const rows = await db.select().from(adminUsers).where(eq(adminUsers.email, email)).limit(1);
  const user = rows[0];
  if (!user || !(await verifyPassword(password, user.passwordHash))) {
    return { error: "Invalid email or password." };
  }
  await createSession(user.id);
  redirect(next.startsWith("/admin") ? next : "/admin");
}

export async function logoutAction() {
  await destroySession();
  redirect("/admin/login");
}

export async function setupAction(_: any, formData: FormData) {
  await ensureSeeded();
  if (await hasAdminUser()) {
    return { error: "An admin account already exists. Please log in." };
  }
  const email = getString(formData, "email").toLowerCase().trim();
  const password = getString(formData, "password");
  const confirm = getString(formData, "confirm");
  const schema = z.object({ email: z.string().email(), password: z.string().min(8) });
  const parsed = schema.safeParse({ email, password });
  if (!parsed.success) return { error: "Provide a valid email and a password of at least 8 characters." };
  if (password !== confirm) return { error: "Passwords do not match." };
  const passwordHash = await hashPassword(password);
  const [user] = await db.insert(adminUsers).values({ email, passwordHash }).returning();
  await createSession(user.id);
  redirect("/admin");
}

export async function forgotPasswordAction(_: any, formData: FormData) {
  await ensureSeeded();
  const email = getString(formData, "email").toLowerCase().trim();
  const rows = await db.select().from(adminUsers).where(eq(adminUsers.email, email)).limit(1);
  const user = rows[0];
  if (user) {
    const token = randomBytes(32).toString("hex");
    const tokenHash = hashToken(token);
    const expiresAt = new Date(Date.now() + 60 * 60 * 1000);
    await db.insert(passwordResetTokens).values({ userId: user.id, tokenHash, expiresAt });
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "";
    const resetUrl = `${baseUrl}/admin/reset-password?token=${token}`;
    // In environments without email delivery, log the reset link for administrator access.
    console.log(`[SENVORA] Password reset link for ${email}: ${resetUrl}`);
  }
  // Always return success to avoid user enumeration
  return { success: "If an account with that email exists, a password reset link has been generated. Please check your email. If email delivery is not configured, contact your system administrator or check server logs." };
}

export async function resetPasswordAction(_: any, formData: FormData) {
  await ensureSeeded();
  const token = getString(formData, "token");
  const password = getString(formData, "password");
  const confirm = getString(formData, "confirm");
  if (!token) return { error: "Invalid or missing reset token." };
  if (password.length < 8) return { error: "Password must be at least 8 characters." };
  if (password !== confirm) return { error: "Passwords do not match." };
  const tokenHash = hashToken(token);
  const rows = await db
    .select()
    .from(passwordResetTokens)
    .where(and(eq(passwordResetTokens.tokenHash, tokenHash), gt(passwordResetTokens.expiresAt, new Date()), isNull(passwordResetTokens.usedAt)))
    .limit(1);
  const rec = rows[0];
  if (!rec) return { error: "This reset link is invalid or has expired." };
  const passwordHash = await hashPassword(password);
  await db.update(adminUsers).set({ passwordHash, updatedAt: new Date() }).where(eq(adminUsers.id, rec.userId));
  await db.update(passwordResetTokens).set({ usedAt: new Date() }).where(eq(passwordResetTokens.id, rec.id));
  redirect("/admin/login?reset=1");
}
