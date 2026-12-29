"use client";
import { useActionState } from "react";
import { sendLead } from "@/app/actions";

export default function LeadForm({ compact = false, interest }: { compact?: boolean; interest?: string }) {
  const [state, action, pending] = useActionState(sendLead, { ok: false, message: "" });
  if (state.ok) return <p role="status" className="rounded-md bg-mist p-4 font-semibold">{state.message}</p>;
  return (
    <form action={action} className="grid gap-3 sm:grid-cols-2">
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" />
      {!compact && <input className="field" name="name" aria-label="Full name" placeholder="Full name" required />}
      <input className="field" type="email" name="email" aria-label="Email" placeholder="Email" required />
      {compact ? <input type="hidden" name="interest" value="Resource updates" /> : <>
        <input className="field" name="company" aria-label="Company" placeholder="Company" />
        <select className="field" name="interest" aria-label="Area of interest" defaultValue={interest}>
          {["Investment or funding","Chlor-alkali","Lithium refining","Sulphuric acid","Solar transmission","Offtake or supply","Partnership"].map(o => <option key={o}>{o}</option>)}
        </select>
        <textarea className="field sm:col-span-2" name="message" rows={4} aria-label="Message" placeholder="How can we work together?" />
      </>}
      <label className="flex gap-2 text-sm sm:col-span-2"><input type="checkbox" name="consent" required />I agree that Weshanu Holdings may use these details to contact me.</label>
      <button className="btn sm:justify-self-start" disabled={pending}>{pending ? "Sending…" : compact ? "Get updates" : "Send enquiry"}</button>
      {state.message && <p role="alert" className="text-red-700 sm:col-span-2">{state.message}</p>}
      {!compact && <p className="text-sm sm:col-span-2">Prefer email? <a className="underline" href="mailto:brian@weshanuholdings.co.za">brian@weshanuholdings.co.za</a></p>}
    </form>
  );
}
