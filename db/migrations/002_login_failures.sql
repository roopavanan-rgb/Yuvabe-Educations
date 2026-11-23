-- Failed admin sign-ins, used to slow down password guessing
CREATE TABLE admin_login_failures (
  id         bigserial PRIMARY KEY,
  email      text NOT NULL,
  ip         text,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX admin_login_failures_email_idx ON admin_login_failures (email, created_at);
CREATE INDEX admin_login_failures_ip_idx ON admin_login_failures (ip, created_at);
