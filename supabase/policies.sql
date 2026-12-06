-- Helper: kya current user is playlist ka member hai?
create or replace function public.is_playlist_member(pid uuid)
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select exists (
    select 1 from playlist_members
    where playlist_id = pid and user_id = auth.uid()
  );
$$;

-- Playlist banana: code khud banta hai, owner member ban jata hai
create or replace function public.create_playlist(p_name text)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  new_id uuid;
  code text;
begin
  if auth.uid() is null then raise exception 'Not authenticated'; end if;

  loop
    code := upper(substr(md5(random()::text || clock_timestamp()::text), 1, 6));
    exit when not exists (select 1 from playlists where join_code = code);
  end loop;

  insert into playlists (name, join_code, owner_id)
  values (trim(p_name), code, auth.uid())
  returning id into new_id;

  insert into playlist_members (playlist_id, user_id)
  values (new_id, auth.uid());

  return new_id;
end;
$$;

-- Code se join karna
create or replace function public.join_playlist(p_code text)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  pid uuid;
begin
  if auth.uid() is null then raise exception 'Not authenticated'; end if;

  select id into pid from playlists where join_code = upper(trim(p_code));
  if pid is null then raise exception 'Invalid join code'; end if;

  insert into playlist_members (playlist_id, user_id)
  values (pid, auth.uid())
  on conflict do nothing;

  return pid;
end;
$$;

-- Sirf logged-in users in functions ko chala saken
revoke execute on function public.create_playlist(text) from public, anon;
revoke execute on function public.join_playlist(text) from public, anon;
grant execute on function public.create_playlist(text) to authenticated;
grant execute on function public.join_playlist(text) to authenticated;

-- Policies
create policy "Members can view their playlists"
  on playlists for select to authenticated
  using (public.is_playlist_member(id));

create policy "Owner can update playlist"
  on playlists for update to authenticated
  using (owner_id = auth.uid()) with check (owner_id = auth.uid());

create policy "Owner can delete playlist"
  on playlists for delete to authenticated
  using (owner_id = auth.uid());

create policy "Members can view members of their playlists"
  on playlist_members for select to authenticated
  using (public.is_playlist_member(playlist_id));

create policy "Members can leave a playlist"
  on playlist_members for delete to authenticated
  using (user_id = auth.uid());