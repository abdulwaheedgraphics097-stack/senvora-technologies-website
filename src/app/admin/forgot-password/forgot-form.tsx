"use client";

import { useActionState } from "react";
import Link from "next/link";
import { forgotPasswordAction } from "../actions";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";

export function ForgotForm() {
  const [state, action, pending] = useActionState(forgotPasswordAction, null as any);
  return (
    <form action={action} className="space-y-4">
      <div>
        <Label htmlFor="email">Email</Label>
        <Input id="email" name="email" type="email" required />
      </div>
      {state?.success && <p className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-700">{state.success}</p>}
      <Button type="submit" className="w-full" disabled={pending}>{pending ? "Submitting..." : "Request Reset Link"}</Button>
      <div className="text-center">
        <Link href="/admin/login" className="text-sm text-brand-cyan hover:underline">Back to login</Link>
      </div>
    </form>
  );
}
