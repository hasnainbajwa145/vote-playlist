"use client";

import { useActionState } from "react";
import { joinPlaylist } from "@/app/playlists/actions";

export default function JoinPlaylistForm() {
  const [state, formAction, pending] = useActionState(joinPlaylist, {});

  return (
    <form action={formAction} className="flex flex-col gap-2">
      <h2 className="font-semibold">Join with a code</h2>
      <input name="code" placeholder="Join code (e.g. A1B2C3)" required className="rounded border p-2 text-black uppercase" />
      {state.error && <p className="text-red-500">{state.error}</p>}
      <button disabled={pending} className="rounded bg-blue-600 p-2 text-white">
        {pending ? "Joining..." : "Join"}
      </button>
    </form>
  );
}