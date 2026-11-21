"use server";

import { redirect } from "next/navigation";
import { deliver_to_ghl } from "@/lib/ghl/deliver";
import { ghl_submission_of, lead_form_of } from "@/lib/lead_forms/lead_forms";
import { submission_allowed } from "@/lib/rate_limit/limit";

export const submit_lead = async (
  form_id: string,
  form_data: FormData,
): Promise<{ status: "failed" }> => {
  const form = lead_form_of(form_id);
  if (!form) return { status: "failed" };
  if (!(await submission_allowed())) return { status: "failed" };
  deliver_to_ghl(ghl_submission_of(form, form_data));
  redirect(form.confirmation);
};
