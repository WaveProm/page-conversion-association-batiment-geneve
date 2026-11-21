import "server-only";
import { z } from "zod";
import type { limit_config } from "./config";
import type { count_failure, count_result } from "./limit_result";

export type transport = {
  fetch: typeof fetch;
  timeout_ms: number;
};

export type bucket = {
  key: string;
  ip: string;
  window_seconds: number;
};

const default_transport: transport = {
  fetch: (input, init) => fetch(input, init),
  timeout_ms: 1_000,
};

const count_schema = z.tuple(
  [z.object({ result: z.int().nonnegative() })],
  z.unknown(),
);

const error_schema = z.object({ error: z.string() });

const refused = (message: string): count_failure => ({
  ok: false,
  code: "refused",
  message,
});

const unreachable = (message: string): count_failure => ({
  ok: false,
  code: "unreachable",
  message,
});

const transaction = (bucket: bucket) => [
  ["INCR", bucket.key],
  ["EXPIRE", bucket.key, bucket.window_seconds, "NX"],
];

const body_json = async (response: Response): Promise<unknown> => {
  try {
    return await response.json();
  } catch {
    return undefined;
  }
};

const counted = (body: unknown): count_result => {
  const parsed = count_schema.safeParse(body);
  if (parsed.success) return { ok: true, count: parsed.data[0].result };
  const discarded = error_schema.safeParse(body);
  return refused(
    discarded.success
      ? `Upstash discarded the transaction: ${discarded.data.error}`
      : "Upstash answered 200 with an unexpected body",
  );
};

const refusal_message = (body: unknown, status: number) => {
  const parsed = error_schema.safeParse(body);
  return parsed.success
    ? `Upstash answered HTTP ${status}: ${parsed.data.error}`
    : `Upstash answered HTTP ${status} with an unexpected body`;
};

const transient = (status: number) => status === 429 || status >= 500;

const outcome_of = async (response: Response): Promise<count_result> => {
  if (response.ok) return counted(await body_json(response));
  if (transient(response.status)) {
    return unreachable(`Upstash answered HTTP ${response.status}`);
  }
  return refused(refusal_message(await body_json(response), response.status));
};

const failure_reason = (error: unknown, timeout_ms: number) => {
  if (!(error instanceof Error)) return "network error";
  return error.name === "TimeoutError"
    ? `timeout after ${timeout_ms} ms`
    : `network error: ${error.message}`;
};

export const count_submission = async (
  bucket: bucket,
  config: limit_config,
  overrides: Partial<transport> = {},
): Promise<count_result> => {
  const transport = { ...default_transport, ...overrides };
  try {
    const response = await transport.fetch(`${config.url}/multi-exec`, {
      method: "POST",
      headers: {
        authorization: `Bearer ${config.token}`,
        "content-type": "application/json",
      },
      body: JSON.stringify(transaction(bucket)),
      signal: AbortSignal.timeout(transport.timeout_ms),
    });
    return await outcome_of(response);
  } catch (error) {
    return unreachable(failure_reason(error, transport.timeout_ms));
  }
};
