import { cn } from "@/lib/cn";

/** Round brand mark: a cheesecake slice on a butter disc. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <span className={cn("grid shrink-0 place-items-center overflow-hidden rounded-full bg-butter", className)} aria-hidden>
      <svg viewBox="0 0 48 48" className="size-[70%]">
        {/* slice body */}
        <path d="M8 30 L38 18 L40 32 Q24 38 8 34 Z" fill="#FBF5EC" />
        {/* crust */}
        <path d="M8 34 Q24 38 40 32 L40 35 Q24 41 8 37 Z" fill="#B07A4F" />
        {/* top glaze */}
        <path d="M8 30 L38 18 L39 22 L9 32 Z" fill="#A84F57" />
        {/* berries */}
        <circle cx="27" cy="20" r="3.2" fill="#A84F57" />
        <circle cx="32" cy="18" r="2.6" fill="#8E414A" />
        <path d="M27 16.5 l1.2 -2 M32 15.2 l1 -1.8" stroke="#3B2418" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    </span>
  );
}
