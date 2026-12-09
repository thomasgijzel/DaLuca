"use client";

import { useActionState, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Label, NativeSelect, Textarea } from "@/components/ui/input";
import { eventTypes, packages } from "@/content/site";
import { submitBooking, type BookingState } from "./actions";
import { cn } from "@/lib/utils";

const stepTitles = ["Wanneer & wat", "Waar & hoeveel", "Jouw gegevens"];

export function BookingForm({ initial }: { initial: { datum?: string; type?: string; pakket?: string } }) {
  const [state, action, pending] = useActionState<BookingState, FormData>(submitBooking, {});
  const [step, setStep] = useState(0);
  const formRef = useRef<HTMLFormElement>(null);
  const today = new Date().toISOString().slice(0, 10);

  function next() {
    const fields = formRef.current?.querySelectorAll<HTMLInputElement>(`[data-step="${step}"] :is(input,select,textarea)`);
    for (const f of fields ?? []) if (!f.reportValidity()) return;
    setStep((s) => Math.min(s + 1, 2));
  }

  const err = (k: string) => state.errors?.[k]?.[0];

  return (
    <form ref={formRef} action={action} className="surface p-6 md:p-10" noValidate={false}>
      <div className="mb-8">
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium text-ink-50">{stepTitles[step]}</span>
          <span className="font-mono text-xs text-ink-400">Stap {step + 1} van 3</span>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-1.5" role="progressbar" aria-valuemin={1} aria-valuemax={3} aria-valuenow={step + 1} aria-label="Voortgang">
          {[0, 1, 2].map((i) => (
            <span key={i} className={cn("h-1 rounded-full transition-colors duration-500", i <= step ? "bg-gold-400" : "bg-white/10")} />
          ))}
        </div>
      </div>

      {state.message && (
        <div role="alert" className="mb-6 rounded-md border border-danger/40 bg-danger/10 px-4 py-3 text-sm text-ink-50">
          <p>{state.message}</p>
          {state.mailto && (
            <Button asChild size="sm" className="mt-3">
              <a href={state.mailto}>Verstuur per mail</a>
            </Button>
          )}
        </div>
      )}

      <fieldset data-step="0" hidden={step !== 0} className="grid gap-5">
        <legend className="sr-only">{stepTitles[0]}</legend>
        <Field id="datum" label="Datum van het feest" error={err("datum")}>
          <Input id="datum" name="datum" type="date" min={today} defaultValue={initial.datum} required />
        </Field>
        <Field id="type" label="Type feest" error={err("type")}>
          <NativeSelect id="type" name="type" defaultValue={initial.type ?? ""} required>
            <option value="" disabled>Kies een optie</option>
            {eventTypes.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
          </NativeSelect>
        </Field>
        <Field id="pakket" label="Pakket (optioneel)">
          <NativeSelect id="pakket" name="pakket" defaultValue={initial.pakket ?? ""}>
            <option value="">Weet ik nog niet</option>
            {packages.map((p) => <option key={p.name} value={p.name}>{p.name}</option>)}
          </NativeSelect>
        </Field>
      </fieldset>

      <fieldset data-step="1" hidden={step !== 1} className="grid gap-5">
        <legend className="sr-only">{stepTitles[1]}</legend>
        <Field id="locatie" label="Plaats of locatie" error={err("locatie")}>
          <Input id="locatie" name="locatie" autoComplete="address-level2" placeholder="Bijv. Amersfoort" required minLength={2} />
        </Field>
        <Field id="gasten" label="Aantal gasten (ongeveer)" error={err("gasten")}>
          <Input id="gasten" name="gasten" type="number" inputMode="numeric" min={1} placeholder="80" required />
        </Field>
      </fieldset>

      <fieldset data-step="2" hidden={step !== 2} className="grid gap-5">
        <legend className="sr-only">{stepTitles[2]}</legend>
        <Field id="naam" label="Naam" error={err("naam")}>
          <Input id="naam" name="naam" autoComplete="name" required minLength={2} />
        </Field>
        <Field id="email" label="E-mailadres" error={err("email")}>
          <Input id="email" name="email" type="email" autoComplete="email" inputMode="email" required />
        </Field>
        <Field id="telefoon" label="Telefoon (optioneel)">
          <Input id="telefoon" name="telefoon" type="tel" autoComplete="tel" inputMode="tel" />
        </Field>
        <Field id="bericht" label="Vertel iets over je feest (optioneel)">
          <Textarea id="bericht" name="bericht" maxLength={2000} placeholder="Sfeer, muziekwensen, band aanwezig…" />
        </Field>
        <div aria-hidden className="absolute -left-[9999px]">
          <label htmlFor="website">Website</label>
          <input id="website" name="website" tabIndex={-1} autoComplete="off" />
        </div>
      </fieldset>

      <div className="mt-8 flex gap-3">
        {step > 0 && (
          <Button type="button" variant="secondary" size="lg" onClick={() => setStep((s) => s - 1)} aria-label="Vorige stap">
            <ArrowLeft />
          </Button>
        )}
        {step < 2 ? (
          <Button type="button" size="lg" className="flex-1" onClick={next}>
            Volgende <ArrowRight />
          </Button>
        ) : (
          <Button type="submit" size="lg" className="flex-1" disabled={pending}>
            {pending ? <><Loader2 className="animate-spin" /> Versturen…</> : <>Verstuur aanvraag <ArrowRight /></>}
          </Button>
        )}
      </div>
      <p className="mt-4 text-center text-xs text-ink-400">Je gegevens gebruik ik alleen om je aanvraag te beantwoorden.</p>
    </form>
  );
}

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <Label htmlFor={id}>{label}</Label>
      {children}
      {error && <p id={`${id}-error`} className="mt-2 text-sm text-danger">{error}</p>}
    </div>
  );
}
