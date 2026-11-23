import "server-only";
import { after } from "next/server";
import { z } from "zod";
import { trade_field } from "@/lib/lead_forms/lead_forms";

type sheet_row = {
  given_name: string;
  family_name: string;
  email: string;
  tel: string;
  organization: string;
  trade: string;
};

type append_result =
  | { ok: true }
  | {
      ok: false;
      code: "refused" | "unreachable" | "misconfigured";
      message: string;
    };

const webhook_timeout_ms = 10_000;

const written_schema = z.object({ ok: z.literal(true) });

const text_of = (form_data: FormData, name: string) => {
  const value = form_data.get(name);
  return typeof value === "string" ? value.trim() : "";
};

const row_of = (form_data: FormData): sheet_row => ({
  given_name: text_of(form_data, "given-name"),
  family_name: text_of(form_data, "family-name"),
  email: text_of(form_data, "email"),
  tel: text_of(form_data, "tel"),
  organization: text_of(form_data, "organization"),
  trade: text_of(form_data, trade_field),
});

const outcome_of = async (response: Response): Promise<append_result> => {
  if (response.status >= 500) {
    return {
      ok: false,
      code: "unreachable",
      message: `HTTP ${response.status}`,
    };
  }
  const answer = written_schema.safeParse(
    await response.json().catch(() => null),
  );
  return answer.success
    ? { ok: true }
    : {
        ok: false,
        code: "refused",
        message: `HTTP ${response.status} without { ok: true }`,
      };
};

const post_row = async (
  url: string,
  row: sheet_row,
): Promise<append_result> => {
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(row),
      redirect: "follow",
      signal: AbortSignal.timeout(webhook_timeout_ms),
    });
    return await outcome_of(response);
  } catch (error) {
    return {
      ok: false,
      code: "unreachable",
      message: error instanceof Error ? error.message : "network failure",
    };
  }
};

const append_row = async (row: sheet_row): Promise<append_result> => {
  const url = process.env.SHEETS_WEBHOOK_URL;
  if (!url) {
    return {
      ok: false,
      code: "misconfigured",
      message: "SHEETS_WEBHOOK_URL is missing",
    };
  }
  return post_row(url, row);
};

export const append_to_sheet = (form_data: FormData) => {
  const row = row_of(form_data);
  after(async () => {
    const result = await append_row(row);
    if (result.ok) console.info("sheets: written");
    else console.warn(`sheets: ${result.code}: ${result.message}`);
  });
};
