"use client";

import { type FormEvent } from "react";

const WHATSAPP_NUMBER = "5493464559293";

export default function ContactForm() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const name = (form.elements.namedItem("name") as HTMLInputElement).value;
    const email = (form.elements.namedItem("email") as HTMLInputElement).value;
    const message = (form.elements.namedItem("message") as HTMLTextAreaElement).value;

    const text = `Hola, soy ${name} (${email}).\n\n${message}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank");
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="mb-1 block text-sm font-medium text-bone-dim" htmlFor="name">
          Nombre
        </label>
        <input
          id="name"
          required
          className="w-full rounded-lg border border-line bg-ink-soft px-4 py-3 text-bone outline-none focus:border-lime"
        />
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-bone-dim" htmlFor="email">
          Email
        </label>
        <input
          id="email"
          type="email"
          required
          className="w-full rounded-lg border border-line bg-ink-soft px-4 py-3 text-bone outline-none focus:border-lime"
        />
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-bone-dim" htmlFor="message">
          Mensaje
        </label>
        <textarea
          id="message"
          required
          rows={4}
          className="w-full rounded-lg border border-line bg-ink-soft px-4 py-3 text-bone outline-none focus:border-lime"
        />
      </div>
      <button
        type="submit"
        className="rounded-full bg-lime px-7 py-3 font-display text-sm font-bold text-ink-dark transition hover:bg-violet-soft"
      >
        Enviar por WhatsApp
      </button>
    </form>
  );
}
