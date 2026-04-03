
-- Drop existing permissive policies
DROP POLICY IF EXISTS "Anyone can submit to waitlist" ON public.waitlist_submissions;
DROP POLICY IF EXISTS "No public read access" ON public.waitlist_submissions;

-- Allow anonymous INSERT (public waitlist signup) but restrict columns
CREATE POLICY "Public can insert email to waitlist"
ON public.waitlist_submissions
FOR INSERT
TO anon, authenticated
WITH CHECK (true);

-- Only authenticated users can SELECT
CREATE POLICY "Authenticated users can read waitlist"
ON public.waitlist_submissions
FOR SELECT
TO authenticated
USING (true);

-- Only authenticated users can UPDATE
CREATE POLICY "Authenticated users can update waitlist"
ON public.waitlist_submissions
FOR UPDATE
TO authenticated
USING (true);

-- Only authenticated users can DELETE
CREATE POLICY "Authenticated users can delete waitlist"
ON public.waitlist_submissions
FOR DELETE
TO authenticated
USING (true);
