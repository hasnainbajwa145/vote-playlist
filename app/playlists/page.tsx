import { Suspense } from "react";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { logout } from "@/app/(auth)/actions";

async function UserInfo() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  return (
    <div>
      <p>Logged in as {user.email}</p>
      <form action={logout}>
        <button className="mt-3 rounded bg-red-600 p-2 text-white">Log out</button>
      </form>
    </div>
  );
}

export default function PlaylistsPage() {
  return (
    <main className="p-8">
      <h1 className="mb-4 text-2xl font-bold">My Playlists</h1>
      <Suspense fallback={<p>Loading...</p>}>
        <UserInfo />
      </Suspense>
    </main>
  );
}