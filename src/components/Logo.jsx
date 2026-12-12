export function Logo({ className = "h-9 w-9" }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id="al-logo-grad"
          x1="0"
          y1="0"
          x2="40"
          y2="40"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FF2E93" />
          <stop offset="100%" stopColor="#8B5CF6" />
        </linearGradient>
        <linearGradient
          id="al-logo-inner"
          x1="8"
          y1="8"
          x2="32"
          y2="32"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#F5D0FE" />
        </linearGradient>
      </defs>

      {/* Rounded squircle badge */}
      <rect
        x="1.5"
        y="1.5"
        width="37"
        height="37"
        rx="11"
        fill="#0D0714"
        stroke="url(#al-logo-grad)"
        strokeWidth="2"
      />

      {/* Subtle glow accent */}
      <circle cx="29" cy="11" r="2.2" fill="#FF2E93" />

      {/* Stylized geometric "A" + "L" monogram */}
      <path
        d="M11 28L16.2 13.5C16.5 12.6 17.7 12.6 18 13.5L23.2 28M13.2 23.2H21"
        stroke="url(#al-logo-inner)"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M25.5 13.2V26.8C25.5 27.46 26.04 28 26.7 28H31"
        stroke="url(#al-logo-grad)"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
