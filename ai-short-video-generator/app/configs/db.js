import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";

// Debug: Log if env variable exists (but hide sensitive parts)
if (!process.env.DRIZZLE_URL) {
  console.error("❌ DRIZZLE_URL is undefined");
  throw new Error("❌ DRIZZLE_URL is missing in environment variables");
} else {
  const safeValue = process.env.DRIZZLE_URL.replace(
    /:\/\/(.*?):(.*?)@/,
    "://****:****@"
  );
  console.log("✅ DRIZZLE_URL loaded:", safeValue);
}

const sql = neon(process.env.DRIZZLE_URL);
export const db = drizzle(sql);
