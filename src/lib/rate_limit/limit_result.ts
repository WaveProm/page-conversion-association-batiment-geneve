import "server-only";

export type count_failure = {
  ok: false;
  code: "refused" | "unreachable";
  message: string;
};

export type count_result = { ok: true; count: number } | count_failure;
