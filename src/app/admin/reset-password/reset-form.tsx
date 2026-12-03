"use client";

import { useActionState } from "react";
import Link from "next/link";
import { resetPasswordAction } from "../actions";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";

export function ResetForm({ token }: { token: string }) {
  const [state, action, pending] = useActionState(resetPasswordAction, null as any);
  return (
    <form action={action} className="space-y-4">
      <input type="hidden" name="token" value={token} />
      <div>
        <Label htmlFor="password">New Password</Label>
        <Input id="password" name="password" type="password" required minLength={8} />
      </div>
      <div>
        <Label htmlFor="confirm">Confirm New Password</Label>
        <Input id="confirm" name="confirm" type="password" required minLength={8} />
      </div>
      {state?.error && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{state.error}</p>}
      <Button type="submit" className="w-full" disabled={pending}>{pending ? "Updating..." : "Update Password"}</Button>
      <div className="text-center">
        <Link href="/admin/login" className="text-sm text-brand-cyan hover:underline">Back to login</Link>
      </div>
    </form>
  );
}
