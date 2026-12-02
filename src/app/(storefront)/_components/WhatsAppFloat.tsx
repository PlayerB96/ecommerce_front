type WhatsAppFloatProps = {
  /** Número en formato internacional sin "+" ni espacios, ej. 51999999999 */
  phone: string;
  message?: string;
};

export function WhatsAppFloat({
  phone,
  message = "Hola, quisiera ayuda con mi compra.",
}: WhatsAppFloatProps) {
  const href = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 flex justify-end px-4">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Escríbenos por WhatsApp"
        className="pointer-events-auto flex h-12 w-12 shrink-0 items-center justify-center bg-brand-black text-brand-white shadow-lg transition-colors hover:bg-brand-orange hover:text-brand-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange"
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <path d="M21 12a8.5 8.5 0 0 1-12.4 7.5L3 21l1.6-5.3A8.5 8.5 0 1 1 21 12Z" />
        </svg>
      </a>
    </div>
  );
}
