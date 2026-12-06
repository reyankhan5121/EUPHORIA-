interface BrandMarkProps {
  className?: string;
}

export function BrandMark({ className = 'h-7 w-7' }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M20 2.5L37.5 20L20 37.5L2.5 20L20 2.5Z"
        stroke="currentColor"
        strokeWidth="1.15"
      />
      <path
        d="M20 6.8L33.2 20L20 33.2L6.8 20L20 6.8Z"
        stroke="currentColor"
        strokeWidth="0.65"
        opacity="0.55"
      />
      <path
        d="M15.2 13.8H25.2M15.2 20H23.4M15.2 26.2H25.4M15.2 13.8V26.2"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="square"
      />
    </svg>
  );
}
