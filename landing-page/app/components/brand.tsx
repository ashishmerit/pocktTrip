import Link from "next/link";

export function BrandMark({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`grid size-10 shrink-0 place-items-center rounded-[15px] bg-forest text-lime shadow-[0_6px_18px_rgba(24,60,50,.15)] ${className}`}
    >
      <svg viewBox="0 0 24 24" fill="none" className="size-6">
        <path d="M5 17.5C9.6 17.5 17.8 15.7 19 6c-6.7.3-12.5 3.1-12.5 8.3 0 1.2.5 2.2 1.3 3.2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M5 20c2.7-4.3 5.7-6.8 10.7-9.2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    </span>
  );
}

export function Wordmark({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="group inline-flex items-center gap-3" aria-label="PocketTrip home">
      <BrandMark />
      <span className={`text-[1.24rem] font-semibold tracking-[-0.055em] ${light ? "text-white" : "text-forest"}`}>
        pockt<span className="font-normal">Trip</span>
      </span>
    </Link>
  );
}

export function ArrowIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
      <path d="M3.5 10h12m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function CheckIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
      <path d="m4.5 10.2 3.6 3.5 7.4-7.4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
