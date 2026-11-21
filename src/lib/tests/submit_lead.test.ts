import { beforeEach, describe, expect, it, vi } from "vitest";

const deliver_to_ghl = vi.fn<(form_data: FormData) => { ok: true }>();
const redirect = vi.fn<(path: string) => void>();
const submission_allowed = vi.fn<() => Promise<boolean>>();

vi.mock("@/lib/ghl/deliver", () => ({
  deliver_to_ghl: (form_data: FormData) => deliver_to_ghl(form_data),
}));
vi.mock("next/navigation", () => ({
  redirect: (path: string) => redirect(path),
}));
vi.mock("@/lib/rate_limit/limit", () => ({
  submission_allowed: () => submission_allowed(),
}));

const { submit_lead } = await import("@/app/actions");

const submission = () => {
  const form_data = new FormData();
  form_data.append("given-name", "Test");
  form_data.append("email", "test@example.com");
  form_data.append("trade", "Sanitaire");
  return form_data;
};

beforeEach(() => {
  vi.resetAllMocks();
  deliver_to_ghl.mockReturnValue({ ok: true });
  submission_allowed.mockResolvedValue(true);
});

describe("submit_lead", () => {
  it("returns failed and delivers nothing when the limit refuses the submission", async () => {
    submission_allowed.mockResolvedValue(false);
    expect(await submit_lead("evenement", submission())).toEqual({
      status: "failed",
    });
    expect(deliver_to_ghl).not.toHaveBeenCalled();
  });

  it("returns failed and delivers nothing for a form that does not exist", async () => {
    expect(await submit_lead("unknown", submission())).toEqual({
      status: "failed",
    });
    expect(deliver_to_ghl).not.toHaveBeenCalled();
  });

  it("hands GoHighLevel the form and the trade in freetext, then redirects to the form's confirmation", async () => {
    await submit_lead("evenement", submission());
    const delivered = deliver_to_ghl.mock.calls[0]?.[0];
    expect(delivered?.get("given-name")).toBe("Test");
    expect(delivered?.get("trade")).toBeNull();
    expect(delivered?.get("freetext")).toBe(
      "Formulaire : Inscription à l'événement du mercredi 2 décembre 2026\nMétier : Sanitaire",
    );
    expect(redirect).toHaveBeenCalledWith("/evenement/merci");
  });
});
