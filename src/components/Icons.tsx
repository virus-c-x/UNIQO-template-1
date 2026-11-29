export function VerifiedInkSeal({ className = '' }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center justify-center shrink-0 ${className}`}
      title="Verified Creator Identity"
      aria-label="Verified Creator Identity"
    >
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="10" fill="#164488" />
        <path
          d="M8.4 12.3L10.8 14.7L15.8 9.6"
          stroke="#FAF8F4"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

export function OnlyFansMark({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="10.2" cy="12" r="6.2" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="10.2" cy="12" r="2.1" fill="currentColor" />
      <path
        d="M16.4 7.8H20.5M17.8 11.6H20.5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function InstagramMark({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="12" cy="12" r="3.6" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="17.1" cy="6.9" r="1" fill="currentColor" />
    </svg>
  );
}

export function XMark({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M4.5 4.5L10.7 12.8L4.4 19.5H6.1L11.5 13.7L15.9 19.5H19.8L13.2 10.7L19 4.5H17.3L12.4 9.7L8.4 4.5H4.5Z"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function TikTokMark({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M14.5 4.5V15.1C14.5 17.5 12.6 19.4 10.2 19.4C7.8 19.4 5.9 17.5 5.9 15.1C5.9 12.7 7.8 10.8 10.2 10.8C10.8 10.8 11.35 10.92 11.85 11.14"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M14.5 4.5C15.15 7.05 17.1 8.85 19.6 9.2"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function TelegramMark({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M20.2 4.8L3.8 11.2L9.4 13.4L17.4 7.7L11.7 14.5L16.8 18.7L20.2 4.8Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M9.4 13.4L10.3 18.2L12.7 15.4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
