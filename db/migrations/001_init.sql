-- Admin accounts for the /admin dashboard
CREATE TABLE admin_users (
  id            serial PRIMARY KEY,
  email         text NOT NULL UNIQUE,
  name          text NOT NULL,
  password_hash text NOT NULL,
  created_at    timestamptz NOT NULL DEFAULT now()
);

-- Login sessions. Only a SHA-256 hash of the cookie token is stored.
CREATE TABLE admin_sessions (
  token_hash text PRIMARY KEY,
  user_id    integer NOT NULL REFERENCES admin_users(id) ON DELETE CASCADE,
  expires_at timestamptz NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX admin_sessions_user_id_idx ON admin_sessions (user_id);

CREATE TABLE newsletters (
  id          serial PRIMARY KEY,
  title       text NOT NULL DEFAULT 'YUVABEAT',
  subtitle    text NOT NULL,
  month       smallint NOT NULL CHECK (month BETWEEN 1 AND 12),
  year        smallint NOT NULL CHECK (year BETWEEN 2000 AND 2100),
  description text NOT NULL,
  image       text NOT NULL,
  link        text NOT NULL,
  published   boolean NOT NULL DEFAULT true,
  created_at  timestamptz NOT NULL DEFAULT now(),
  updated_at  timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX newsletters_date_idx ON newsletters (year DESC, month DESC);

CREATE TABLE blogs (
  id             serial PRIMARY KEY,
  slug           text NOT NULL UNIQUE,
  title          text NOT NULL,
  excerpt        text NOT NULL DEFAULT '',
  content        text NOT NULL DEFAULT '',   -- Markdown
  featured_image text NOT NULL DEFAULT '',
  image_position text NOT NULL DEFAULT 'center',
  date_published timestamptz NOT NULL DEFAULT now(),
  reading_time   text NOT NULL DEFAULT '3 mins',
  categories     text[] NOT NULL DEFAULT '{}',
  tags           text[] NOT NULL DEFAULT '{}',
  is_featured    boolean NOT NULL DEFAULT false,
  published      boolean NOT NULL DEFAULT true,
  created_at     timestamptz NOT NULL DEFAULT now(),
  updated_at     timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX blogs_published_date_idx ON blogs (published, date_published DESC);
