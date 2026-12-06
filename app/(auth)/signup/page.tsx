"use client";

import Link from "next/link";
import { useActionState } from "react";
import { signup } from "../actions";

export default function SignupPage() {
  const [state, formAction, pending] = useActionState(signup, {});

  return (
    <main className="mx-auto max-w-sm p-8">
      <h1 className="mb-4 text-2xl font-bold">Sign up</h1>
      <form action={formAction} className="flex flex-col gap-3">
        <input name="name" type="text" placeholder="Name" required className="rounded border p-2 text-black" />
        <input name="email" type="email" placeholder="Email" required className="rounded border p-2 text-black" />
        <input name="password" type="password" placeholder="Password (min 6 characters)" required minLength={6} className="rounded border p-2 text-black" />
        {state.error && <p className="text-red-500">{state.error}</p>}
        <button disabled={pending} className="rounded bg-green-600 p-2 text-white">
          {pending ? "Creating account..." : "Sign up"}
        </button>
      </form>
      <p className="mt-4 text-sm">
        Have an account? <Link href="/login" className="underline">Log in</Link>
      </p>
    </main>
  );
}