export function FishMark({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      width="52"
      height="32"
      viewBox="0 0 80 48"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M5 24C22 2 48 2 65 24C48 46 22 46 5 24Z"
        stroke="currentColor"
        strokeWidth="2.5"
      />
      <path
        d="m58 17 17-9v32l-17-9M14 24h35M27 12l12 12-12 12"
        stroke="currentColor"
        strokeWidth="2"
      />
      <circle cx="51" cy="20" r="2.2" fill="currentColor" />
    </svg>
  );
}
