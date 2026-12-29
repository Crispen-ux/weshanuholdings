"use server";
export type State = { ok: boolean; message: string };
export async function sendLead(_: State, data: FormData): Promise<State> {
  const lead = Object.fromEntries(["name","email","company","interest","message","consent"].map(k => [k, String(data.get(k) ?? "").trim().slice(0, 2000)]));
  if (data.get("website")) return { ok: true, message: "Thank you." };
  if (!/^\S+@\S+\.\S+$/.test(lead.email)) return { ok: false, message: "Enter a valid email address." };
  if (!lead.consent) return { ok: false, message: "Tick the consent box so we can contact you." };
  const fail = { ok: false, message: "Your enquiry was not sent. Please email brian@weshanuholdings.co.za." };
  if (!process.env.LEAD_WEBHOOK_URL) return fail;
  try {
    const r = await fetch(process.env.LEAD_WEBHOOK_URL, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...lead, at: new Date().toISOString() }) });
    return r.ok ? { ok: true, message: "Enquiry sent. We will be in touch by email." } : fail;
  } catch { return fail; }
}
