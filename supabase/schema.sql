CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  username TEXT NOT NULL UNIQUE,
  avatar_url TEXT,
  role TEXT NOT NULL DEFAULT 'member' CHECK (role IN ('admin', 'moderator', 'member')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE public.categories (
  id TEXT PRIMARY KEY,
  name_ar TEXT NOT NULL,
  name_en TEXT NOT NULL,
  content_type TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE public.content_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  type TEXT NOT NULL CHECK (type IN ('command', 'intro', 'mod', 'skin', 'map', 'object', 'image', 'script', 'vehicle')),
  title_ar TEXT NOT NULL,
  title_en TEXT NOT NULL,
  description_ar TEXT NOT NULL DEFAULT '',
  description_en TEXT NOT NULL DEFAULT '',
  command_text TEXT,
  syntax TEXT,
  example TEXT,
  permission_level TEXT,
  category_id TEXT REFERENCES public.categories(id),
  tags TEXT[] NOT NULL DEFAULT '{}',
  image_urls TEXT[] NOT NULL DEFAULT '{}',
  download_links JSONB NOT NULL DEFAULT '[]'::jsonb,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  author_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  views INTEGER NOT NULL DEFAULT 0 CHECK (views >= 0),
  downloads INTEGER NOT NULL DEFAULT 0 CHECK (downloads >= 0),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX content_items_public_listing ON public.content_items (type, created_at DESC) WHERE status = 'approved';
CREATE INDEX content_items_author ON public.content_items (author_id, created_at DESC);
CREATE INDEX content_items_tags ON public.content_items USING GIN (tags);

CREATE TABLE public.comments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  content_id UUID NOT NULL REFERENCES public.content_items(id) ON DELETE CASCADE,
  author_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  body TEXT NOT NULL CHECK (char_length(body) BETWEEN 1 AND 2000),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE public.votes (
  content_id UUID NOT NULL REFERENCES public.content_items(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  value SMALLINT NOT NULL CHECK (value IN (-1, 1)),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (content_id, user_id)
);

CREATE OR REPLACE FUNCTION public.current_user_is_staff()
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND role IN ('admin', 'moderator')
  );
$$;

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.content_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.votes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "profiles are publicly readable" ON public.profiles
  FOR SELECT USING (true);
CREATE POLICY "users update their own profile" ON public.profiles
  FOR UPDATE USING (auth.uid() = id) WITH CHECK (auth.uid() = id);

CREATE POLICY "categories are publicly readable" ON public.categories
  FOR SELECT USING (true);
CREATE POLICY "staff manage categories" ON public.categories
  FOR ALL USING (public.current_user_is_staff())
  WITH CHECK (public.current_user_is_staff());

CREATE POLICY "approved content is public; owners and staff can read submissions" ON public.content_items
  FOR SELECT USING (status = 'approved' OR author_id = auth.uid() OR public.current_user_is_staff());
CREATE POLICY "authenticated users submit their own content" ON public.content_items
  FOR INSERT WITH CHECK (auth.uid() = author_id AND status = 'pending');
CREATE POLICY "owners update pending content; staff manage all content" ON public.content_items
  FOR UPDATE USING ((author_id = auth.uid() AND status = 'pending') OR public.current_user_is_staff())
  WITH CHECK ((author_id = auth.uid() AND status = 'pending') OR public.current_user_is_staff());
CREATE POLICY "staff delete content" ON public.content_items
  FOR DELETE USING (public.current_user_is_staff());

CREATE POLICY "comments on approved content are public" ON public.comments
  FOR SELECT USING (EXISTS (
    SELECT 1 FROM public.content_items c
    WHERE c.id = content_id AND (c.status = 'approved' OR c.author_id = auth.uid() OR public.current_user_is_staff())
  ));
CREATE POLICY "authenticated users add comments as themselves" ON public.comments
  FOR INSERT WITH CHECK (auth.uid() = author_id);
CREATE POLICY "authors and staff delete comments" ON public.comments
  FOR DELETE USING (author_id = auth.uid() OR public.current_user_is_staff());

CREATE POLICY "votes are publicly readable" ON public.votes
  FOR SELECT USING (true);
CREATE POLICY "users manage their own votes" ON public.votes
  FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "users update their own votes" ON public.votes
  FOR UPDATE USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
CREATE POLICY "users delete their own votes" ON public.votes
  FOR DELETE USING (auth.uid() = user_id);
