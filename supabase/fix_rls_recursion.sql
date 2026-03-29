-- ============================================================
-- FIX: Infinite recursion in users table RLS policies
-- Run this in Supabase SQL Editor → https://supabase.com/dashboard
-- ============================================================

-- STEP 1: Create a SECURITY DEFINER function that bypasses RLS
-- This lets policies check the caller's role WITHOUT triggering
-- another RLS evaluation (which would cause the recursion loop).

CREATE OR REPLACE FUNCTION public.get_my_role()
RETURNS text
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT role FROM public.users WHERE auth_id = auth.uid()::text LIMIT 1;
$$;

-- ============================================================
-- STEP 2: Drop the broken recursive policies on `users`
-- ============================================================

DROP POLICY IF EXISTS "Admin full access users" ON public.users;
DROP POLICY IF EXISTS "Users read own data"     ON public.users;
DROP POLICY IF EXISTS "Users update own data"   ON public.users;
DROP POLICY IF EXISTS "Users insert own data"   ON public.users;

-- ============================================================
-- STEP 3: Re-create user policies using the safe function
-- ============================================================

-- Any authenticated user can read their own row
CREATE POLICY "Users read own data"
  ON public.users FOR SELECT
  USING (auth.uid()::text = auth_id);

-- Users can update only their own row
CREATE POLICY "Users update own data"
  ON public.users FOR UPDATE
  USING (auth.uid()::text = auth_id);

-- Users can insert only their own row
CREATE POLICY "Users insert own data"
  ON public.users FOR INSERT
  WITH CHECK (auth.uid()::text = auth_id);

-- Admins get full access — uses the safe SECURITY DEFINER function
-- (no recursive query into users!)
CREATE POLICY "Admin full access users"
  ON public.users FOR ALL
  USING (public.get_my_role() = 'admin');

-- ============================================================
-- STEP 4: Also fix other tables that do the same sub-query
-- (they query users from inside their own policy — safe because
--  those tables are NOT users, but replace anyway for clarity)
-- ============================================================

-- Helper: check if current user has one of the given roles
CREATE OR REPLACE FUNCTION public.has_role(required_roles text[])
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.users
    WHERE auth_id = auth.uid()::text
      AND role = ANY(required_roles)
  );
$$;

-- ============================================================
-- STEP 5: Verify — query your own user row (should work now)
-- ============================================================
-- SELECT * FROM public.users WHERE auth_id = auth.uid()::text;
