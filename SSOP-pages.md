# SSOP - the 4 pages and their two forms

## Shapes

| Data | Origin | Destination | Boundary | Shape | Illegal state it forbids |
| ---- | ------ | ----------- | -------- | ----- | ------------------------ |
| form id | hidden input of a form, bound by `LeadForm` | `submit_lead` | `lead_form_of(form_id)` in `lib/lead_forms/lead_forms.ts` | `lead_form_id` = `"rejoindre" \| "evenement"` | a submission for a form that does not exist, or a redirect to a page that does not exist |
| submission | `FormData` of the browser | the GoHighLevel module | `ghl_submission_of(form, form_data)` | `FormData` whose keys are dictionary keys, `freetext` holding the form and the trade | a trade lost because its key is outside the dictionary |
| image | `public/images/*.jpg`, kept from Door into Summer | `next/image` | the build, which fails on a missing file | path, width, height, dominant hue | a photo with no dimensions, a layout shift |

## Order

| Produces | Needs | Parameters | Returns | File |
| -------- | ----- | ---------- | ------- | ---- |
| `lead_form_of` | form id | `form_id: string` | `lead_form \| undefined` | `src/lib/lead_forms/lead_forms.ts` |
| `ghl_submission_of` | `lead_form`, `FormData` | `form: lead_form, form_data: FormData` | `FormData` | `src/lib/lead_forms/lead_forms.ts` |
| `submit_lead` | `lead_form_of`, `ghl_submission_of`, `deliver_to_ghl`, `submission_allowed` | `form_id: string, form_data: FormData` | `{ status: "failed" }`, or a redirect | `src/app/actions.ts` |
| page components | copy of `page-spec.md`, images | none | JSX | `src/components/*.tsx`, `src/sections/*.tsx` |
| routes | page components, `LeadForm` | none | pages | `src/app/**/page.tsx` |

Edges: `submit_lead` needs `lead_form_of` and `ghl_submission_of`; routes need the components and `LeadForm`, which needs `submit_lead`.
Boundary data: the form id, the `FormData`, the image files.

Sort:

1. `lead_forms.ts`
2. `actions.ts`; the shared components: `call_to_action`, `badge`, `photo`, `bento`, `section_layout`, `field`
3. sections of the landing and of the event page
4. the four routes, `layout.tsx`

## Checks

| Module | Change it confines | What a caller must know |
| ------ | ------------------ | ----------------------- |
| `lead_forms` | which forms exist, the page each one confirms on, how a submission is written for GoHighLevel | `lead_form_of(id)` gives the form or nothing; `ghl_submission_of(form, data)` gives the data the GoHighLevel module reads |
| `actions` | what a submission triggers | `submit_lead(id, data)` redirects to the form's confirmation, or answers `failed` |
| `photo` | how a kept image is shown: optimizer settings, its dominant-hue mask | `src`, `alt`, `sizes`, the hue, the object position |
| `lead_form_fields` | the fields and their labels, shared by both forms | the form id and the label of the button |

## Ownership

| Fact | Owner | Readers | Writer |
| ---- | ----- | ------- | ------ |
| a submission is in flight | `LeadForm` (`useActionState`) | its fieldset | `LeadForm` |
| a submission failed | `LeadForm` | the failure notice | `submit_lead` through `LeadForm` |
| which page confirms a form | `lead_forms` | `submit_lead` | `lead_forms` |

## Amendments
- `src/lib/kept_images.ts` holds each kept image with its size, its dominant-hue mask class and its aspect class, read by `Photo`, `Hero` and `SplitSection`; one row of the Checks table: it confines which file shows where and how it is masked.
- `src/lib/event.ts` holds the two outbound links of the event, the itinerary and the calendar entry.
- `ContactForm` and `TextField` replace the template's `Field` for the two forms; `Field` stays unused, kept until its removal is approved.
