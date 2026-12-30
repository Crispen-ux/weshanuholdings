"use client";

import { useEffect, useActionState, useRef } from "react";
import { AlertCircle, ArrowRight, CheckCircle2, ChevronDown, Mail } from "lucide-react";
import { sendLead } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const interests = [
  "Investment or funding",
  "Chlor-alkali",
  "Lithium refining",
  "Sulphuric acid",
  "Solar transmission",
  "Offtake or supply",
  "Partnership",
];

export default function LeadForm({ compact = false, interest }: { compact?: boolean; interest?: string }) {
  const [state, action, pending] = useActionState(sendLead, { ok: false, message: "" });
  const formRef = useRef<HTMLFormElement>(null);
  const snapshot = useRef<Record<string, string>>({});

  // React resets the form after a server action, so keep what the user typed
  // when the attempt failed and they have to try again or email us instead.
  // The restore is deferred one tick so it runs after React's own reset effect.
  useEffect(() => {
    if (state.ok || !state.message || !formRef.current) return;
    const timer = setTimeout(() => {
      const form = formRef.current;
      if (!form) return;
      for (const [key, value] of Object.entries(snapshot.current)) {
        if (key === "consent") continue;
        const el = form.elements.namedItem(key);
        if (el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement || el instanceof HTMLSelectElement) el.value = value;
      }
      const box = form.querySelector<HTMLButtonElement>('[role="checkbox"]');
      if (box) {
        const want = snapshot.current.consent !== undefined;
        if ((box.getAttribute("data-state") === "checked") !== want) box.click();
      }
    }, 0);
    return () => clearTimeout(timer);
  }, [state]);

  if (state.ok) {
    return (
      <div role="status" className="rounded-2xl border border-teal/25 bg-teal/5 p-6">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 size-6 shrink-0 text-teal" />
          <div>
            <p className="font-display text-lg font-semibold text-ink">{compact ? "You’re subscribed" : "Thank you"}</p>
            <p className="mt-1 text-sm text-muted">{state.message}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      action={action}
      onSubmitCapture={e => {
        const snap: Record<string, string> = {};
        (new FormData(e.currentTarget) as unknown as Map<string, unknown>).forEach((v, k) => { snap[k] = String(v); });
        snapshot.current = snap;
      }}
      className="grid gap-4 sm:grid-cols-2"
    >
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      {!compact && (
        <div className="space-y-1.5">
          <Label htmlFor="lead-name">Full name</Label>
          <Input id="lead-name" name="name" placeholder="Your full name" required />
        </div>
      )}
      <div className="space-y-1.5">
        <Label htmlFor="lead-email">Email</Label>
        <Input id="lead-email" type="email" name="email" placeholder="you@company.com" required />
      </div>
      {compact ? (
        <input type="hidden" name="interest" value="Resource updates" />
      ) : <>
        <div className="space-y-1.5">
          <Label htmlFor="lead-company">Company</Label>
          <Input id="lead-company" name="company" placeholder="Organisation" />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="lead-interest">Area of interest</Label>
          <div className="relative">
            <select
              id="lead-interest"
              name="interest"
              defaultValue={interest && interests.includes(interest) ? interest : interests[0]}
              className="h-11 w-full appearance-none rounded-lg border border-ink/15 bg-white px-3.5 pr-10 text-base text-ink shadow-xs transition-colors focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/20"
            >
              {interests.map(o => <option key={o} value={o}>{o}</option>)}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-ink/50" aria-hidden="true" />
          </div>
        </div>
        <div className="space-y-1.5 sm:col-span-2">
          <Label htmlFor="lead-message">Message</Label>
          <Textarea id="lead-message" name="message" rows={4} placeholder="Tell us about your interest, volumes or project…" />
        </div>
      </>}
      <div className="flex items-start gap-3 sm:col-span-2">
        <Checkbox id="lead-consent" name="consent" className="mt-0.5" />
        <Label htmlFor="lead-consent" className="cursor-pointer text-sm font-normal leading-relaxed text-muted">
          I agree that Weshanu Holdings may use these details to contact me.
        </Label>
      </div>
      <div className="sm:col-span-2">
        <Button type="submit" disabled={pending} size="lg">
          {pending ? "Sending…" : compact ? "Get updates" : "Send enquiry"} <ArrowRight />
        </Button>
      </div>
      {state.message && (
        <p role="alert" className="flex items-start gap-2 text-sm text-red-700 sm:col-span-2">
          <AlertCircle className="mt-0.5 size-4 shrink-0" />{state.message}
        </p>
      )}
      {!compact && (
        <p className="flex items-center gap-1.5 text-xs text-muted sm:col-span-2">
          <Mail className="size-3.5 text-teal" /> Prefer email? <a className="font-semibold text-ink underline underline-offset-4 hover:text-teal" href="mailto:brian@weshanuholdings.co.za">brian@weshanuholdings.co.za</a>
        </p>
      )}
    </form>
  );
}
