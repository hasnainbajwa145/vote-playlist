"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

type FormState = { error?: string };

export async function createPlaylist(_prev: FormState, formData: FormData): Promise<FormState> {
  const name = String(formData.get("name") ?? "").trim();
  if (!name) return { error: "Playlist name is required" };

  const supabase = await createClient();
  const { data, error } = await supabase.rpc("create_playlist", { p_name: name });
  if (error) return { error: error.message };

  redirect(`/playlists/${data}`);
}

export async function joinPlaylist(_prev: FormState, formData: FormData): Promise<FormState> {
  const code = String(formData.get("code") ?? "").trim();
  if (!code) return { error: "Join code is required" };

  const supabase = await createClient();
  const { data, error } = await supabase.rpc("join_playlist", { p_code: code });
  if (error) return { error: error.message };

  redirect(`/playlists/${data}`);
}