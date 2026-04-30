import { site } from "@/lib/site";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`flex items-center gap-2 ${className}`}>
      <span
        aria-hidden
        className="grid h-9 w-9 place-items-center rounded-xl gradient-warm text-white shadow-md shadow-orange-500/30"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-5 w-5"
        >
          <path d="M5 11h14" />
          <path d="M5 11a7 7 0 0 1 14 0" />
          <path d="M3 15h18" />
          <path d="M7 19h10" />
        </svg>
      </span>
      <span className="text-lg font-extrabold tracking-tight text-secondary">
        {site.brand}
      </span>
    </span>
  );
}
