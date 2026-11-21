import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

let request_headers = new Headers();

vi.mock("next/headers", () => ({ headers: async () => request_headers }));

const { submission_allowed } = await import("../limit");

const site = "example.ch";
const ip = "203.0.113.7";
const another_ip = "198.51.100.9";
const endpoint = "https://engaging-lemming-323051.upstash.io/multi-exec";
const key = `lead:${site}:${ip}`;

type call = { url: string; init: RequestInit | undefined };

const request_from = (host: string, forwarded_for: string) =>
  new Headers({ host, "x-forwarded-for": forwarded_for });

const key_of = (init: RequestInit | undefined): string =>
  JSON.parse(String(init?.body))[0][1];

const counting = () => {
  const counts = new Map<string, number>();
  const calls: call[] = [];
  const fetch_fn: typeof fetch = async (input, init) => {
    calls.push({ url: String(input), init });
    const count = (counts.get(key_of(init)) ?? 0) + 1;
    counts.set(key_of(init), count);
    return Response.json([{ result: count }, { result: count === 1 ? 1 : 0 }]);
  };
  return { calls, fetch: fetch_fn };
};

const answering = (step: () => Response) => {
  const calls: call[] = [];
  const fetch_fn: typeof fetch = async (input, init) => {
    calls.push({ url: String(input), init });
    return step();
  };
  return { calls, fetch: fetch_fn };
};

const timed_out: typeof fetch = async () => {
  throw new DOMException(
    "The operation was aborted due to timeout",
    "TimeoutError",
  );
};

const hanging: typeof fetch = (_input, init) =>
  new Promise((_resolve, reject) => {
    init?.signal?.addEventListener("abort", () => reject(init.signal?.reason));
  });

const network_failure: typeof fetch = async () => {
  throw new TypeError("fetch failed");
};

const warn = vi.fn<(message: string) => void>();

const last_warning = () => warn.mock.calls.at(-1)?.[0] ?? "";

beforeEach(() => {
  warn.mockClear();
  vi.spyOn(console, "warn").mockImplementation(warn);
  vi.stubEnv("NODE_ENV", "production");
  vi.stubEnv("RATE_LIMIT_ALLOWED_IPS", "");
  vi.stubEnv(
    "UPSTASH_REDIS_REST_URL",
    "https://engaging-lemming-323051.upstash.io",
  );
  vi.stubEnv("UPSTASH_REDIS_REST_TOKEN", "SECRET-TOKEN");
  request_headers = request_from(site, `${ip}, 10.0.0.1`);
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

describe("submission_allowed", () => {
  it("refuses the twenty-first submission of one IP on one site, one POST to /multi-exec shaped like the curl each, and lets another IP through", async () => {
    const store = counting();
    const answers: boolean[] = [];
    for (let submission = 1; submission <= 21; submission += 1) {
      answers.push(await submission_allowed({ fetch: store.fetch }));
    }
    expect(answers).toEqual([...Array.from({ length: 20 }, () => true), false]);
    expect(store.calls).toHaveLength(21);
    const first = store.calls[0];
    expect(first?.url).toBe(endpoint);
    expect(first?.init?.method).toBe("POST");
    expect(new Headers(first?.init?.headers).get("authorization")).toBe(
      "Bearer SECRET-TOKEN",
    );
    expect(JSON.parse(String(first?.init?.body))).toEqual([
      ["INCR", key],
      ["EXPIRE", key, 86400, "NX"],
    ]);
    expect(first?.init?.signal).toBeInstanceOf(AbortSignal);
    expect(first?.url).not.toContain("SECRET-TOKEN");
    expect(warn).toHaveBeenCalledTimes(1);
    expect(last_warning()).toContain(
      `rate_limit: refused: submission 21 of ${key}`,
    );
    request_headers = request_from(site, another_ip);
    await expect(submission_allowed({ fetch: store.fetch })).resolves.toBe(
      true,
    );
    expect(store.calls).toHaveLength(22);
    expect(key_of(store.calls[21]?.init)).toBe(`lead:${site}:${another_ip}`);
  });

  it("lets the submission through, with one rate_limit warning and no exception, on a timeout, a rejection, a 500, a 401, a discarded transaction, an unexpected body, a missing variable and a request without IP", async () => {
    await expect(submission_allowed({ fetch: timed_out })).resolves.toBe(true);
    expect(last_warning()).toBe(
      "rate_limit: unreachable: timeout after 1000 ms",
    );
    await expect(
      submission_allowed({ fetch: hanging, timeout_ms: 5 }),
    ).resolves.toBe(true);
    expect(last_warning()).toBe("rate_limit: unreachable: timeout after 5 ms");
    await expect(submission_allowed({ fetch: network_failure })).resolves.toBe(
      true,
    );
    expect(last_warning()).toBe(
      "rate_limit: unreachable: network error: fetch failed",
    );
    await expect(
      submission_allowed({
        fetch: answering(() => new Response("", { status: 500 })).fetch,
      }),
    ).resolves.toBe(true);
    expect(last_warning()).toBe(
      "rate_limit: unreachable: Upstash answered HTTP 500",
    );
    await expect(
      submission_allowed({
        fetch: answering(() =>
          Response.json({ error: "Unauthorized" }, { status: 401 }),
        ).fetch,
      }),
    ).resolves.toBe(true);
    expect(last_warning()).toBe(
      "rate_limit: refused: Upstash answered HTTP 401: Unauthorized",
    );
    await expect(
      submission_allowed({
        fetch: answering(() =>
          Response.json({ error: "ERR max daily request limit exceeded" }),
        ).fetch,
      }),
    ).resolves.toBe(true);
    expect(last_warning()).toBe(
      "rate_limit: refused: Upstash discarded the transaction: ERR max daily request limit exceeded",
    );
    await expect(
      submission_allowed({
        fetch: answering(() => Response.json([{ error: "ERR" }, { result: 0 }]))
          .fetch,
      }),
    ).resolves.toBe(true);
    expect(last_warning()).toBe(
      "rate_limit: refused: Upstash answered 200 with an unexpected body",
    );
    expect(warn).toHaveBeenCalledTimes(7);

    vi.stubEnv("UPSTASH_REDIS_REST_TOKEN", "");
    const unconfigured = answering(() => Response.json([{ result: 1 }]));
    await expect(
      submission_allowed({ fetch: unconfigured.fetch }),
    ).resolves.toBe(true);
    expect(unconfigured.calls).toHaveLength(0);
    expect(last_warning()).toBe(
      "rate_limit: misconfigured: Invalid or missing environment variables: UPSTASH_REDIS_REST_TOKEN",
    );

    vi.stubEnv("UPSTASH_REDIS_REST_TOKEN", "SECRET-TOKEN");
    request_headers = new Headers({ host: site });
    const unkeyed = answering(() => Response.json([{ result: 1 }]));
    await expect(submission_allowed({ fetch: unkeyed.fetch })).resolves.toBe(
      true,
    );
    expect(unkeyed.calls).toHaveLength(0);
    expect(last_warning()).toBe(
      "rate_limit: unkeyed: the request carries no host or no client IP",
    );
    expect(warn).toHaveBeenCalledTimes(9);
  });

  it("never counts an allowed IP, and never calls Upstash outside production", async () => {
    vi.stubEnv("RATE_LIMIT_ALLOWED_IPS", ` ${ip},${another_ip} `);
    const store = counting();
    for (let submission = 1; submission <= 21; submission += 1) {
      await expect(submission_allowed({ fetch: store.fetch })).resolves.toBe(
        true,
      );
    }
    expect(store.calls).toHaveLength(0);
    request_headers = request_from(site, "192.0.2.4");
    await expect(submission_allowed({ fetch: store.fetch })).resolves.toBe(
      true,
    );
    expect(store.calls).toHaveLength(1);
    expect(key_of(store.calls[0]?.init)).toBe(`lead:${site}:192.0.2.4`);
    vi.stubEnv("NODE_ENV", "test");
    vi.stubEnv("UPSTASH_REDIS_REST_TOKEN", "");
    for (let submission = 1; submission <= 21; submission += 1) {
      await expect(submission_allowed({ fetch: store.fetch })).resolves.toBe(
        true,
      );
    }
    expect(store.calls).toHaveLength(1);
    expect(warn).not.toHaveBeenCalled();
  });
});
