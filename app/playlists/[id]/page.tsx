import { Suspense } from "react";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

async function Room({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: playlist } = await supabase
    .from("playlists")
    .select("id, name, join_code")
    .eq("id", id)
    .maybeSingle();
  if (!playlist) notFound();

  const { data: members } = await supabase
    .from("playlist_members")
    .select("user_id, profiles(name)")
    .eq("playlist_id", id);

  return (
    <div>
      <h1 className="text-2xl font-bold">{playlist.name}</h1>
      <p className="mt-1">
        Share this code: <span className="rounded bg-white/10 px-2 py-1 font-mono">{playlist.join_code}</span>
      </p>

      <h2 className="mt-6 font-semibold">Members ({members?.length ?? 0})</h2>
      <ul className="list-disc pl-5">
        {members?.map((m) => (
          <li key={m.user_id}>{(m.profiles as unknown as { name: string } | null)?.name ?? "Unknown"}</li>
        ))}
      </ul>

      <p className="mt-6 opacity-70">Songs will appear here in Phase 4.</p>
    </div>
  );
}

export default function PlaylistPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <main className="mx-auto max-w-xl p-8">
      <Link href="/playlists" className="text-sm underline">← Back to playlists</Link>
      <Suspense fallback={<p className="mt-4">Loading...</p>}>
        <Room params={params} />
      </Suspense>
    </main>
  );
}