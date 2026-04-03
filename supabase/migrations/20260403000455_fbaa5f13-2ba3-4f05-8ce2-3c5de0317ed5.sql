
-- Remove UPDATE and DELETE policies - only service role (backend) should manage waitlist
DROP POLICY IF EXISTS "Authenticated users can update waitlist" ON public.waitlist_submissions;
DROP POLICY IF EXISTS "Authenticated users can delete waitlist" ON public.waitlist_submissions;
