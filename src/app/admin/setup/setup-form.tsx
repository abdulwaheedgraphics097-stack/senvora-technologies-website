"use client";

import { useActionState } from "react";
import { setupAction } from "../actions";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";

export function SetupForm() {
  const [state, action, pending] = useActionState(setupAction, null as any);
  return (
    <form action={action} className="space-y-4">
      <div>
        <Label htmlFor="email">Admin Email</Label>
        <Input id="email" name="email" type="email" required />
      </div>
      <div>
        <Label htmlFor="password">Password</Label>
        <Input id="password" name="password" type="password" required minLength={8} />
        <p className="mt-1 text-xs text-slate-500">Minimum 8 characters.</p>
      </div>
      <div>
        <Label htmlFor="confirm">Confirm Password</Label>
        <Input id="confirm" name="confirm" type="password" required minLength={8} />
      </div>
      {state?.error && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{state.error}</p>}
      <Button type="submit" className="w-full" disabled={pending}>{pending ? "Creating account..." : "Create Admin Account"}</Button>
    </form>
  );
}
