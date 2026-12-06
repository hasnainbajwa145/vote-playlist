import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { logout } from "@/app/(auth)/actions";
import CreatePlaylistForm from "@/components/CreatePlaylistForm";
import JoinPlaylistForm from "@/components/JoinPlaylistForm";

async function PlaylistList() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: playlists } = await supabase
    .from("playlists")
    .select("id, name, join_code")
    .order("created_at", { ascending: false });

  return (
    <div>
      <p className="mb-4 text-sm">Logged in as {user.email}</p>
      {playlists && playlists.length > 0 ? (
        <ul className="flex flex-col gap-2">
          {playlists.map((p) => (
            <li key={p.id}>
              <Link href={`/playlists/${p.id}`} className="block rounded border p-3 hover:bg-white/10">
                <span className="font-semibold">{p.name}</span>
                <span className="ml-2 text-sm opacity-70">Code: {p.join_code}</span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="opacity-70">You have no playlists yet. Create or join one below.</p>
      )}
      <form action={logout}>
        <button className="mt-4 rounded bg-red-600 p-2 text-white">Log out</button>
      </form>
    </div>
  );
}

export default function PlaylistsPage() {
  return (
    <main className="mx-auto max-w-xl p-8">
      <h1 className="mb-4 text-2xl font-bold">My Playlists</h1>
      <Suspense fallback={<p>Loading...</p>}>
        <PlaylistList />
      </Suspense>
      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <CreatePlaylistForm />
        <JoinPlaylistForm />
      </div>
    </main>
  );
}