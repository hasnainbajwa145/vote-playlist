import { Suspense } from "react";
import { createClient } from "@/lib/supabase/server";

async function ConnectionStatus() {
  const supabase = await createClient();
  const { error } = await supabase.auth.getSession();

  return (
    <p>{error ? "Supabase error: " + error.message : "Supabase connected ✅"}</p>
  );
}

export default function Home() {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">Vote Playlist</h1>
      <Suspense fallback={<p>Checking connection...</p>}>
        <ConnectionStatus />
      </Suspense>
    </main>
  );
}