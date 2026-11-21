import "server-only";
import { headers } from "next/headers";
import { read_config } from "./config";
import { type bucket, count_submission, type transport } from "./upstash";

export const submissions_per_window = 20;
const window_seconds = 86_400;

type header_reader = { get: (name: string) => string | null };

const client_ip = (request_headers: header_reader) => {
  const [first = ""] = (request_headers.get("x-forwarded-for") ?? "").split(
    ",",
  );
  return first.trim().replace(/^::ffff:/i, "") || undefined;
};

const bucket_of = (request_headers: header_reader): bucket | undefined => {
  const host = request_headers.get("host")?.trim();
  const ip = client_ip(request_headers);
  if (!host || !ip) return undefined;
  return { key: `lead:${host}:${ip}`, ip, window_seconds };
};

const in_production = () => process.env.NODE_ENV === "production";

const open = (code: string, message: string) => {
  console.warn(`rate_limit: ${code}: ${message}`);
  return true;
};

const decide = async (overrides: Partial<transport>) => {
  if (!in_production()) return true;
  const config = read_config();
  if (!config.ok) return open(config.code, config.message);
  const bucket = bucket_of(await headers());
  if (!bucket) {
    return open("unkeyed", "the request carries no host or no client IP");
  }
  if (config.config.allowed_ips.includes(bucket.ip)) return true;
  const counted = await count_submission(bucket, config.config, overrides);
  if (!counted.ok) return open(counted.code, counted.message);
  if (counted.count <= submissions_per_window) return true;
  console.warn(
    `rate_limit: refused: submission ${counted.count} of ${bucket.key} within ${window_seconds} s`,
  );
  return false;
};

export const submission_allowed = async (
  overrides: Partial<transport> = {},
): Promise<boolean> => {
  try {
    return await decide(overrides);
  } catch (error) {
    return open("unreachable", `the limit threw: ${String(error)}`);
  }
};
