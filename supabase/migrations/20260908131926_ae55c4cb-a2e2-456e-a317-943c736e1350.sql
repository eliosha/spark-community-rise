CREATE TABLE public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  source text not null default 'website',
  subscribed_at timestamp with time zone default now(),
  status text not null default 'active'
);

GRANT INSERT ON public.newsletter_subscribers TO anon;
GRANT SELECT ON public.newsletter_subscribers TO service_role;
GRANT ALL ON public.newsletter_subscribers TO service_role;

ALTER TABLE public.newsletter_subscribers ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public newsletter signups"
ON public.newsletter_subscribers
FOR INSERT
TO anon
WITH CHECK (true);

CREATE POLICY "Service role can read subscribers"
ON public.newsletter_subscribers
FOR SELECT
TO service_role
USING (true);