"use client";

import { useActionState } from "react";
import { useTranslations } from "next-intl";
import { submitContactForm, type ContactFormState } from "./actions";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { CheckCircle, AlertCircle, Loader2 } from "lucide-react";

const initialState: ContactFormState = {
  success: false,
  message: "",
};

export function ContactForm() {
  const t = useTranslations("contact.form");
  const [state, formAction, isPending] = useActionState(submitContactForm, initialState);

  return (
    <form action={formAction} className="space-y-6">
      {/* Status Message */}
      {state.message && (
        <div
          className={`p-4 flex items-start gap-3 ${
            state.success
              ? "bg-green-500/10 border border-green-500/30 text-green-400"
              : "bg-destructive/10 border border-destructive/30 text-destructive"
          }`}
        >
          {state.success ? (
            <CheckCircle className="w-5 h-5 shrink-0 mt-0.5" />
          ) : (
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          )}
          <span>{state.message}</span>
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
            {t("name")} *
          </label>
          <Input
            id="name"
            name="name"
            required
            placeholder={t("name")}
            aria-describedby={state.errors?.name ? "name-error" : undefined}
          />
          {state.errors?.name && (
            <p id="name-error" className="mt-1 text-sm text-destructive">
              {state.errors.name[0]}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
            {t("email")} *
          </label>
          <Input
            id="email"
            name="email"
            type="email"
            required
            placeholder={t("email")}
            aria-describedby={state.errors?.email ? "email-error" : undefined}
          />
          {state.errors?.email && (
            <p id="email-error" className="mt-1 text-sm text-destructive">
              {state.errors.email[0]}
            </p>
          )}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
            {t("phone")}
          </label>
          <Input id="phone" name="phone" type="tel" placeholder={t("phone")} />
        </div>

        <div>
          <label htmlFor="subject" className="block text-sm font-medium text-foreground mb-2">
            {t("subject")}
          </label>
          <Input id="subject" name="subject" placeholder={t("subject")} />
        </div>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
          {t("message")} *
        </label>
        <Textarea
          id="message"
          name="message"
          required
          rows={6}
          placeholder={t("message")}
          aria-describedby={state.errors?.message ? "message-error" : undefined}
        />
        {state.errors?.message && (
          <p id="message-error" className="mt-1 text-sm text-destructive">
            {state.errors.message[0]}
          </p>
        )}
      </div>

      {/* Honeypot field - hidden from users */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website (leave empty)</label>
        <input
          type="text"
          id="website"
          name="website"
          autoComplete="off"
          tabIndex={-1}
        />
      </div>

      <Button type="submit" size="lg" disabled={isPending} className="w-full md:w-auto">
        {isPending ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            {t("sending")}
          </>
        ) : (
          t("submit")
        )}
      </Button>
    </form>
  );
}
