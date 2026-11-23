"use server";

import { redirect } from "next/navigation";
import { deliver_to_ghl } from "@/lib/ghl/deliver";
import { lead_form_of, submission_of } from "@/lib/lead_forms/lead_forms";
import { send_confirmation } from "@/lib/mail/send";
import { submission_allowed } from "@/lib/rate_limit/limit";
import { append_to_sheet } from "@/lib/sheets/append";

export const submit_lead = async (
  form_id: string,
  form_data: FormData,
): Promise<{ status: "failed" }> => {
  const form = lead_form_of(form_id);
  if (!form) return { status: "failed" };
  if (!(await submission_allowed())) return { status: "failed" };
  const submission = submission_of(form, form_data);
  if (form.destination === "ghl") {
    deliver_to_ghl(submission);
    redirect(form.confirmation);
  }
  const confirmation = await send_confirmation(submission);
  if (!confirmation.ok) return { status: "failed" };
  append_to_sheet(form_data);
  redirect(form.confirmation);
};
