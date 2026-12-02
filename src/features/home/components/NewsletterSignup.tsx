"use client";

import { siteContainerClass } from "@/shared/ui/siteContainer";
import { useState, type FormEvent } from "react";
import { z } from "zod";

type NewsletterSignupProps = {
  title?: string;
  description?: string;
};

type Status = "idle" | "error" | "done";

const emailSchema = z.email();
const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange";

export function NewsletterSignup({
  title = "Entérate primero de las novedades",
  description = "Recibe lanzamientos y ofertas en tu correo.",
}: NewsletterSignupProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!emailSchema.safeParse(email.trim()).success) {
      setStatus("error");
      return;
    }
    // TODO: enviar al endpoint del backend cuando exista el contrato.
    setStatus("done");
    setEmail("");
  }

  return (
    <section aria-labelledby="newsletter-title" className="bg-brand-black text-brand-white">
      <div className={`${siteContainerClass} grid gap-8 py-14 md:grid-cols-2 md:items-center`}>
        <div>
          <h2
            id="newsletter-title"
            className="font-sans text-2xl font-semibold tracking-tight sm:text-3xl"
          >
            {title}
          </h2>
          <p className="mt-3 max-w-md font-serif text-base italic text-brand-white/80">
            {description}
          </p>
        </div>

        <form onSubmit={onSubmit} noValidate className="flex flex-col gap-3">
          <label htmlFor="newsletter-email" className="sr-only">
            Correo electrónico
          </label>
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              id="newsletter-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Tu correo electrónico"
              aria-invalid={status === "error"}
              aria-describedby="newsletter-feedback"
              className={`min-w-0 flex-1 bg-brand-white px-4 py-3 font-sans text-sm text-brand-black placeholder:text-brand-black/50 ${focusRing}`}
            />
            <button
              type="submit"
              className={`bg-brand-orange px-6 py-3 font-sans text-sm font-semibold text-brand-black transition hover:bg-brand-white ${focusRing}`}
            >
              Suscribirme
            </button>
          </div>
          <p
            id="newsletter-feedback"
            role="status"
            className={`min-h-5 font-sans text-sm ${
              status === "error" ? "text-brand-orange" : "text-brand-white"
            }`}
          >
            {status === "error"
              ? "Escribe un correo válido, por ejemplo nombre@correo.com."
              : status === "done"
                ? "Listo, te avisaremos de las novedades."
                : ""}
          </p>
        </form>
      </div>
    </section>
  );
}