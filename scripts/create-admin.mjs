// Creates an admin login for /admin, or resets the password if the email exists.
// Run: npm run admin:create -- you@example.com "Your Name"
// The password is asked for in the terminal (or read from ADMIN_PASSWORD).
import crypto from "node:crypto";
import readline from "node:readline";
import pg from "pg";

const [email, ...nameParts] = process.argv.slice(2);
const name = nameParts.join(" ") || (email ? email.split("@")[0] : "");
if (!email || !email.includes("@")) {
  console.error('Usage: npm run admin:create -- you@example.com "Your Name"');
  process.exit(1);
}

function askHidden(question) {
  return new Promise((resolve) => {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
    rl._writeToOutput = (s) => {
      if (s.includes(question)) rl.output.write(s);
      else rl.output.write("*");
    };
    rl.question(question, (answer) => {
      rl.close();
      process.stdout.write("\n");
      resolve(answer);
    });
  });
}

const password = process.env.ADMIN_PASSWORD || (await askHidden("Password (min 10 characters): "));
if (password.length < 10) {
  console.error("Password must be at least 10 characters.");
  process.exit(1);
}

// Same format as src/lib/auth.ts: scrypt$<salt>$<hash>
const salt = crypto.randomBytes(16);
const hash = crypto.scryptSync(password.normalize("NFKC"), salt, 64);
const passwordHash = `scrypt$${salt.toString("base64")}$${hash.toString("base64")}`;

const client = new pg.Client({ connectionString: process.env.DATABASE_URL });
await client.connect();
try {
  const { rows } = await client.query(
    `INSERT INTO admin_users (email, name, password_hash) VALUES (lower($1), $2, $3)
     ON CONFLICT (email) DO UPDATE SET name = EXCLUDED.name, password_hash = EXCLUDED.password_hash
     RETURNING id, (xmax = 0) AS created`,
    [email, name, passwordHash]
  );
  // A password reset signs the user out everywhere
  if (!rows[0].created) await client.query("DELETE FROM admin_sessions WHERE user_id = $1", [rows[0].id]);
  console.log(`${rows[0].created ? "Created" : "Updated password for"} admin ${email.toLowerCase()}`);
} finally {
  await client.end();
}
