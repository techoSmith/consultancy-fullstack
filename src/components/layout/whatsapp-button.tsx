import { site } from "@/lib/site";

/** Rendered only when a verified WhatsApp business number is configured. */
export function WhatsAppButton() {
  if (!site.contactReady.whatsapp) return null;

  const digits = site.contact.whatsapp.replace(/\D/g, "");
  if (!digits) return null;

  const message = encodeURIComponent(
    "Hello Consultancy Solutions, I would like to know more about your recruitment services.",
  );

  return (
    <a
      href={`https://wa.me/${digits}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Consultancy Solutions on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#128C7E] text-white shadow-lift transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#128C7E]"
    >
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true">
        <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.47-2.4-1.48-.89-.79-1.48-1.77-1.65-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.44-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.6-.92-2.19-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.01-1.04 2.46 0 1.45 1.06 2.85 1.21 3.05.15.2 2.08 3.17 5.04 4.45.7.3 1.25.48 1.68.62.71.22 1.35.19 1.86.12.57-.09 1.75-.71 2-1.4.25-.69.25-1.28.17-1.4-.07-.13-.27-.2-.57-.35zM12.04 21.5h-.01a9.4 9.4 0 0 1-4.79-1.31l-.34-.2-3.56.93.95-3.47-.22-.36a9.38 9.38 0 0 1-1.44-5.01c0-5.18 4.22-9.4 9.42-9.4 2.51 0 4.87.98 6.64 2.75a9.33 9.33 0 0 1 2.75 6.66c0 5.19-4.22 9.41-9.4 9.41zm8-17.41A11.32 11.32 0 0 0 12.04 1C5.8 1 .72 6.07.72 12.31c0 2 .52 3.95 1.52 5.67L.63 23.5l5.66-1.48a11.3 11.3 0 0 0 5.75 1.56h.01c6.24 0 11.32-5.07 11.32-11.31 0-3.02-1.18-5.87-3.33-8.01z" />
      </svg>
    </a>
  );
}
