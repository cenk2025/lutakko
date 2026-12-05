-- 2026-12-05: Security hardening
--
-- Run this in the Supabase SQL editor.
-- Idempotent: safe to re-run.
--
-- Fixes a privilege escalation: the "profiles self update" RLS policy lets a
-- user update ANY column of their own row — including is_admin, which was
-- added later. Any signed-in user could promote themselves to admin and then
-- write ads (whose cta_href is rendered as a link on the public homepage).

------------------------------------------------------------------------------
-- 1. Column-level privileges: signed-in users may only touch profile fields
--    the app actually edits. is_admin / email / timestamps are off-limits.
--    (RLS still restricts which ROW they can touch.)
------------------------------------------------------------------------------
revoke insert, update on public.profiles from anon, authenticated;

grant insert (id, full_name, phone, preferred_lang)
    on public.profiles to authenticated;
grant update (full_name, phone, preferred_lang)
    on public.profiles to authenticated;

------------------------------------------------------------------------------
-- 2. Defence in depth: refuse any is_admin change coming through the API
--    (anon / authenticated JWT). The SQL editor, service_role and the
--    postgres role are unaffected, so admins can still be promoted there:
--       update public.profiles set is_admin = true where email = '...';
------------------------------------------------------------------------------
create or replace function public.guard_profile_is_admin()
returns trigger
language plpgsql
as $$
begin
    if coalesce(auth.role(), '') in ('anon', 'authenticated') then
        if tg_op = 'INSERT' and new.is_admin then
            raise exception 'is_admin cannot be set via the API';
        elsif tg_op = 'UPDATE' and new.is_admin is distinct from old.is_admin then
            raise exception 'is_admin cannot be changed via the API';
        end if;
    end if;
    return new;
end;
$$;

drop trigger if exists profiles_guard_is_admin on public.profiles;
create trigger profiles_guard_is_admin
    before insert or update on public.profiles
    for each row execute function public.guard_profile_is_admin();

------------------------------------------------------------------------------
-- 3. Audit: list current admins. If anyone unexpected shows up here, they
--    may have used the hole above — demote them and review public.ads.
--       select id, email, updated_at from public.profiles where is_admin;
------------------------------------------------------------------------------

------------------------------------------------------------------------------
-- 4. Ads: only allow safe URL schemes, so a compromised admin account can't
--    plant javascript: / data: links on the public site.
------------------------------------------------------------------------------
alter table public.ads drop constraint if exists ads_cta_href_scheme;
alter table public.ads add constraint ads_cta_href_scheme check (
    cta_href is null or cta_href ~* '^(https://|mailto:)'
);

alter table public.ads drop constraint if exists ads_image_url_scheme;
alter table public.ads add constraint ads_image_url_scheme check (
    image_url is null or image_url ~* '^(https://|/[^/])'
);
