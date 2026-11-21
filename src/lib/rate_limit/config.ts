import "server-only";
import { z } from "zod";

const env_schema = z.object({
  UPSTASH_REDIS_REST_URL: z.url({ protocol: /^https$/ }),
  UPSTASH_REDIS_REST_TOKEN: z.string().min(1),
  RATE_LIMIT_ALLOWED_IPS: z.string().optional(),
});

export type limit_config = {
  url: string;
  token: string;
  allowed_ips: string[];
};

const ips_of = (list: string | undefined) =>
  (list ?? "")
    .split(",")
    .map((ip) => ip.trim())
    .filter((ip) => ip !== "");

export type config_result =
  | { ok: true; config: limit_config }
  | { ok: false; code: "misconfigured"; message: string };

export const parse_config = (
  env: Record<string, string | undefined>,
): config_result => {
  const parsed = env_schema.safeParse(env);
  if (!parsed.success) {
    const names = parsed.error.issues.map((issue) => issue.path.join("."));
    return {
      ok: false,
      code: "misconfigured",
      message: `Invalid or missing environment variables: ${names.join(", ")}`,
    };
  }
  return {
    ok: true,
    config: {
      url: parsed.data.UPSTASH_REDIS_REST_URL.replace(/\/+$/, ""),
      token: parsed.data.UPSTASH_REDIS_REST_TOKEN,
      allowed_ips: ips_of(parsed.data.RATE_LIMIT_ALLOWED_IPS),
    },
  };
};

export const read_config = () => parse_config(process.env);
