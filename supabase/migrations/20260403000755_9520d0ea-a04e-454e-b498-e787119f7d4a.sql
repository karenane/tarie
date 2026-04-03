
CREATE TABLE public.volunteer_submissions (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  role_interest TEXT,
  message TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.volunteer_submissions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can submit volunteer signup"
ON public.volunteer_submissions
FOR INSERT
TO anon, authenticated
WITH CHECK (true);

CREATE POLICY "Authenticated users can read volunteers"
ON public.volunteer_submissions
FOR SELECT
TO authenticated
USING (true);
