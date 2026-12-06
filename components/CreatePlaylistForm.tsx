"use client";

import { useActionState } from "react";
import { createPlaylist } from "@/app/playlists/actions";

export default function CreatePlaylistForm() {
  const [state, formAction, pending] = useActionState(createPlaylist, {});

  return (
    <form action={formAction} className="flex flex-col gap-2">
      <h2 className="font-semibold">Create a playlist</h2>
      <input name="name" placeholder="Playlist name" required className="rounded border p-2 text-black" />
      {state.error && <p className="text-red-500">{state.error}</p>}
      <button disabled={pending} className="rounded bg-green-600 p-2 text-white">
        {pending ? "Creating..." : "Create"}
      </button>
    </form>
  );
}