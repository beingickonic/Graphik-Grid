import { siteContent } from '../data/content';

interface WhatsAppButtonProps {
  hidden?: boolean;
}

export function WhatsAppButton({ hidden = false }: WhatsAppButtonProps) {
  if (hidden) return null;

  const { href, ariaLabel } = siteContent.whatsapp;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      className="
        fixed bottom-5 right-5 z-40
        inline-flex h-12 w-12 items-center justify-center
        rounded-full border border-cobalt bg-cobalt text-on-cobalt
        shadow-card transition-all duration-200
        hover:scale-105 hover:bg-cobalt-hover hover:shadow-card-hover
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt focus-visible:ring-offset-2 focus-visible:ring-offset-canvas
        motion-reduce:transition-none motion-reduce:hover:scale-100
      "
    >
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M12.03 2C6.51 2 2.03 6.48 2.03 12c0 1.77.46 3.5 1.34 5.02L2 22l5.12-1.34A9.96 9.96 0 0 0 12.03 22c5.52 0 10-4.48 10-10S17.55 2 12.03 2Zm5.83 14.12c-.25.7-1.45 1.34-2.01 1.42-.52.08-1.18.11-1.91-.12-.44-.14-1.01-.33-1.74-.64-3.05-1.32-5.04-4.39-5.19-4.59-.15-.2-1.24-1.65-1.24-3.15s.78-2.23 1.06-2.54c.28-.3.61-.38.81-.38.2 0 .41 0 .59.01.19.01.44-.07.69.53.25.6.86 2.1.94 2.25.08.15.13.33.03.53-.1.2-.15.33-.3.51-.15.18-.32.4-.45.54-.15.15-.31.31-.13.61.18.3.8 1.32 1.72 2.14 1.18 1.05 2.18 1.38 2.48 1.53.3.15.48.13.66-.08.18-.2.76-.88.96-1.18.2-.3.4-.25.68-.15.28.1 1.77.83 2.07.99.3.15.5.23.58.35.08.13.08.73-.17 1.43Z" />
      </svg>
    </a>
  );
}
